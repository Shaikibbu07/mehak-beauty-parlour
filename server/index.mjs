import crypto from 'node:crypto';
import http from 'node:http';

const PORT = Number(process.env.PORT || 8787);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const OTP_SECRET = process.env.OTP_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

// Supported live SMS/WhatsApp OTP providers (set env keys on Render / host):
// Option A: MSG91 (India SMS) — MSG91_AUTH_KEY, MSG91_TEMPLATE_ID
// Option B: 2Factor.in (India SMS) — TWOFACTOR_API_KEY
// Option C: Twilio (Global SMS/WhatsApp) — TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';

const WALLET_PACKS_SERVER = {
  'pack-1000': { payAmount: 1000, creditAmount: 1100, expiryMonths: 6 },
  'pack-2000': { payAmount: 2000, creditAmount: 2200, expiryMonths: 6 },
  'pack-5000': { payAmount: 5000, creditAmount: 5750, expiryMonths: 12 },
};

// In-memory store (swap with Postgres/Redis/Supabase for multi-instance prod)
const otpStore = new Map(); // phone -> { hash, expiresAt, attempts, lastSentAt }

function sha256(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function sendJson(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function normalizeE164(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

async function sendRealOtpSms(e164Phone, otp) {
  // 1) Twilio (works for India + all countries)
  if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_FROM_NUMBER
  ) {
    const auth = Buffer.from(
      `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`
    ).toString('base64');
    const body = new URLSearchParams({
      From: process.env.TWILIO_FROM_NUMBER,
      To: e164Phone,
      Body: `Your Mehak Beauty Parlour login OTP is ${otp}. Valid for 5 minutes.`,
    });
    const resp = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body,
      }
    );
    if (!resp.ok) {
      throw new Error(`Twilio SMS failed (${resp.status})`);
    }
    return 'twilio';
  }

  // 2) MSG91 (India SMS)
  if (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) {
    const mobile = e164Phone.replace(/\D/g, '');
    const resp = await fetch(
      `https://control.msg91.com/api/v5/otp?template_id=${encodeURIComponent(
        process.env.MSG91_TEMPLATE_ID
      )}&mobile=${encodeURIComponent(mobile)}&otp=${encodeURIComponent(otp)}`,
      {
        method: 'POST',
        headers: { authkey: process.env.MSG91_AUTH_KEY },
      }
    );
    if (!resp.ok) {
      throw new Error(`MSG91 SMS failed (${resp.status})`);
    }
    return 'msg91';
  }

  // 3) 2Factor.in (India SMS)
  if (process.env.TWOFACTOR_API_KEY) {
    const mobile = e164Phone.replace(/\D/g, '').slice(-10);
    const resp = await fetch(
      `https://2factor.in/API/V1/${encodeURIComponent(
        process.env.TWOFACTOR_API_KEY
      )}/SMS/${encodeURIComponent(mobile)}/${encodeURIComponent(otp)}`,
      { method: 'GET' }
    );
    if (!resp.ok) {
      throw new Error(`2Factor SMS failed (${resp.status})`);
    }
    return '2factor';
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    });
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);

  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      const otpConfigured = Boolean(
        (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) ||
          (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) ||
          process.env.TWOFACTOR_API_KEY
      );
      sendJson(res, 200, {
        ok: true,
        otpConfigured,
        razorpayConfigured: Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET),
      });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/send-otp') {
      const body = await readJson(req);
      const e164 = normalizeE164(body.phone);
      if (!e164) {
        sendJson(res, 400, { error: 'Enter a valid mobile number.' });
        return;
      }

      const prev = otpStore.get(e164);
      const now = Date.now();
      if (prev && now - prev.lastSentAt < 30_000) {
        sendJson(res, 429, { error: 'Please wait 30 seconds before resending OTP.' });
        return;
      }

      const otp = String(crypto.randomInt(100000, 999999));
      const provider = await sendRealOtpSms(e164, otp);
      if (!provider) {
        sendJson(res, 503, {
          error:
            'Live SMS OTP provider not configured. Add TWILIO, MSG91, or 2FACTOR environment keys on the server.',
        });
        return;
      }

      otpStore.set(e164, {
        hash: sha256(`${OTP_SECRET}:${e164}:${otp}`),
        expiresAt: now + 5 * 60 * 1000,
        attempts: 0,
        lastSentAt: now,
      });

      sendJson(res, 200, { ok: true, provider, expiresInSeconds: 300 });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/verify-otp') {
      const body = await readJson(req);
      const e164 = normalizeE164(body.phone);
      const otp = String(body.otp || '').replace(/\D/g, '');
      if (!e164 || otp.length < 4 || otp.length > 6) {
        sendJson(res, 400, { error: 'Invalid mobile number or OTP format.' });
        return;
      }

      const record = otpStore.get(e164);
      if (!record || Date.now() > record.expiresAt) {
        otpStore.delete(e164);
        sendJson(res, 401, { error: 'OTP expired. Please request a new code.' });
        return;
      }

      if (record.attempts >= 5) {
        otpStore.delete(e164);
        sendJson(res, 429, { error: 'Too many invalid attempts. Request a new OTP.' });
        return;
      }

      const expected = sha256(`${OTP_SECRET}:${e164}:${otp}`);
      if (expected !== record.hash) {
        record.attempts += 1;
        sendJson(res, 401, { error: 'Incorrect OTP code.' });
        return;
      }

      otpStore.delete(e164);
      const token = signToken({
        sub: e164,
        role: 'customer',
        iat: Date.now(),
        exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
      });
      sendJson(res, 200, { ok: true, phone: e164, token });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/wallet/create-order') {
      if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
        sendJson(res, 503, {
          error: 'Razorpay payment keys not configured on the server.',
        });
        return;
      }
      const body = await readJson(req);
      const pack = WALLET_PACKS_SERVER[body.packId];
      if (!pack) {
        sendJson(res, 400, { error: 'Invalid wallet pack.' });
        return;
      }

      const auth = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');
      const rzpResp = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: pack.payAmount * 100,
          currency: 'INR',
          receipt: `mehak_${body.packId}_${Date.now()}`,
        }),
      });
      if (!rzpResp.ok) {
        sendJson(res, 502, { error: 'Failed to create Razorpay order.' });
        return;
      }
      const order = await rzpResp.json();
      sendJson(res, 200, {
        ok: true,
        keyId: RAZORPAY_KEY_ID,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        pack,
      });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/wallet/verify-payment') {
      if (!RAZORPAY_KEY_SECRET) {
        sendJson(res, 503, { error: 'Razorpay secret not configured.' });
        return;
      }
      const body = await readJson(req);
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature, packId } = body;
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        sendJson(res, 400, { error: 'Missing payment verification fields.' });
        return;
      }

      const generated = crypto
        .createHmac('sha256', RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (generated !== razorpay_signature) {
        sendJson(res, 400, { error: 'Payment signature verification failed.' });
        return;
      }

      const pack = WALLET_PACKS_SERVER[packId];
      sendJson(res, 200, {
        ok: true,
        verified: true,
        paymentId: razorpay_payment_id,
        creditAmount: pack ? pack.creditAmount : 0,
      });
      return;
    }

    sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    sendJson(res, 500, { error: err instanceof Error ? err.message : 'Server error' });
  }
});

server.listen(PORT, () => {
  console.log(`Mehak Beauty Parlour OTP & Payment API running on :${PORT}`);
});
