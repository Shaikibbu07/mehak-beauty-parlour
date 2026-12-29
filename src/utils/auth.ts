// Salted SHA-256 digests so no plaintext Owner/Staff PINs ship in frontend bundles.
const OWNER_PHONE_DIGEST =
  'fc0480d84f5a4b9a81976552a459dc1471a2aa43236f78ddf27e56d9fa07a263';
const OWNER_PIN_DIGEST =
  '77943e8483e62af612d48d1208464fb56bc4a36f0c4f2f6634c67e9c45ddf6e0';
const STAFF_PIN_DIGEST =
  '1b9159c4f369e46f0ecfdfe0b2c68c54d2ca06d7c08ece481f05310a39b523ca';

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function extractLocal10(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '').slice(-10);
}

export async function verifyOwnerPhone(rawPhone: string): Promise<boolean> {
  const local10 = extractLocal10(rawPhone);
  if (local10.length !== 10) return false;
  const hash = await sha256Hex(`mehak-owner-phone:${local10}`);
  return hash === OWNER_PHONE_DIGEST;
}

export async function verifyOwnerCredentials(
  rawPhone: string,
  rawPin: string
): Promise<boolean> {
  const local10 = extractLocal10(rawPhone);
  const cleanPin = rawPin.trim();
  if (local10.length !== 10 || cleanPin.length !== 4) return false;
  const [phoneHash, pinHash] = await Promise.all([
    sha256Hex(`mehak-owner-phone:${local10}`),
    sha256Hex(`mehak-owner-pin:${cleanPin}`),
  ]);
  return phoneHash === OWNER_PHONE_DIGEST && pinHash === OWNER_PIN_DIGEST;
}

export async function verifyStaffPin(rawPin: string): Promise<boolean> {
  const cleanPin = rawPin.trim();
  if (cleanPin.length !== 4) return false;
  const hash = await sha256Hex(`mehak-staff-pin:${cleanPin}`);
  return hash === STAFF_PIN_DIGEST;
}
