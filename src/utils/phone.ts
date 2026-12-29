export interface CountryDialOption {
  code: string;
  country: string;
  flag: string;
  minDigits: number;
  maxDigits: number;
}

export const COUNTRY_DIAL_OPTIONS: CountryDialOption[] = [
  { code: '+91', country: 'India', flag: '🇮🇳', minDigits: 10, maxDigits: 10 },
  { code: '+971', country: 'UAE', flag: '🇦🇪', minDigits: 8, maxDigits: 10 },
  { code: '+1', country: 'USA / Canada', flag: '🇺🇸', minDigits: 10, maxDigits: 10 },
  { code: '+44', country: 'UK', flag: '🇬🇧', minDigits: 9, maxDigits: 11 },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦', minDigits: 8, maxDigits: 10 },
  { code: '+974', country: 'Qatar', flag: '🇶🇦', minDigits: 7, maxDigits: 9 },
  { code: '+965', country: 'Kuwait', flag: '🇰🇼', minDigits: 7, maxDigits: 9 },
  { code: '+968', country: 'Oman', flag: '🇴🇲', minDigits: 7, maxDigits: 9 },
  { code: '+973', country: 'Bahrain', flag: '🇧🇭', minDigits: 7, maxDigits: 9 },
  { code: '+65', country: 'Singapore', flag: '🇸🇬', minDigits: 8, maxDigits: 9 },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾', minDigits: 8, maxDigits: 11 },
  { code: '+61', country: 'Australia', flag: '🇦🇺', minDigits: 8, maxDigits: 10 },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿', minDigits: 8, maxDigits: 10 },
  { code: '+49', country: 'Germany', flag: '🇩🇪', minDigits: 8, maxDigits: 12 },
  { code: '+33', country: 'France', flag: '🇫🇷', minDigits: 9, maxDigits: 10 },
  { code: '+39', country: 'Italy', flag: '🇮🇹', minDigits: 8, maxDigits: 11 },
  { code: '+34', country: 'Spain', flag: '🇪🇸', minDigits: 8, maxDigits: 10 },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱', minDigits: 8, maxDigits: 10 },
  { code: '+41', country: 'Switzerland', flag: '🇨🇭', minDigits: 8, maxDigits: 10 },
  { code: '+977', country: 'Nepal', flag: '🇳🇵', minDigits: 8, maxDigits: 10 },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰', minDigits: 8, maxDigits: 10 },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩', minDigits: 8, maxDigits: 11 },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰', minDigits: 9, maxDigits: 11 },
  { code: '+81', country: 'Japan', flag: '🇯🇵', minDigits: 9, maxDigits: 11 },
  { code: '+82', country: 'South Korea', flag: '🇰🇷', minDigits: 8, maxDigits: 11 },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩', minDigits: 8, maxDigits: 12 },
  { code: '+66', country: 'Thailand', flag: '🇹🇭', minDigits: 8, maxDigits: 10 },
  { code: '+27', country: 'South Africa', flag: '🇿🇦', minDigits: 8, maxDigits: 10 },
];

/**
 * Normalizes Indian numbers (10 digits or +91/91XXXXXXXXXX) to 10-digit canonical format
 * for compatibility with seeded wallets/owner ID, and keeps any international E.164
 * number (+<code><digits>) intact across countries.
 */
export function normalizePhone(raw: string, defaultDialCode = '+91'): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  const digitsOnly = trimmed.replace(/\D/g, '');
  if (!digitsOnly) return '';

  // Explicit international format with + prefix
  if (trimmed.startsWith('+')) {
    if (trimmed.startsWith('+91') && digitsOnly.length === 12) {
      return digitsOnly.slice(2);
    }
    return `+${digitsOnly}`;
  }

  const cleanDial = defaultDialCode.replace(/\D/g, '') || '91';
  if (cleanDial === '91') {
    if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
      return digitsOnly.slice(2);
    }
    return digitsOnly.length > 10 && digitsOnly.length <= 15
      ? `+${digitsOnly}`
      : digitsOnly;
  }

  return `+${cleanDial}${digitsOnly}`;
}

export function isValidLocalPhone(digits: string, dialCode: string): boolean {
  const cleanDigits = digits.replace(/\D/g, '');
  const cleanDial = dialCode.replace(/\D/g, '');
  if (!cleanDial || cleanDial.length > 4) return false;
  if (cleanDial === '91') return cleanDigits.length === 10;
  // ITU E.164 numbers allow 6–14 subscriber digits, max 15 total digits including dial code
  const totalLen = cleanDial.length + cleanDigits.length;
  return cleanDigits.length >= 6 && cleanDigits.length <= 14 && totalLen <= 15;
}

export function isValidStoredPhone(storedPhone: string): boolean {
  const trimmed = (storedPhone || '').trim();
  if (!trimmed) return false;
  const numericOnly = trimmed.replace(/\D/g, '');
  if (trimmed.startsWith('+')) {
    return numericOnly.length >= 8 && numericOnly.length <= 15;
  }
  return numericOnly.length === 10;
}

export function formatDisplayPhone(storedPhone: string): string {
  const trimmed = (storedPhone || '').trim();
  if (!trimmed) return '';
  if (!trimmed.startsWith('+')) {
    return /^\d{10}$/.test(trimmed) ? `+91 ${trimmed}` : trimmed;
  }
  const match = COUNTRY_DIAL_OPTIONS.find((opt) =>
    trimmed.startsWith(opt.code)
  );
  if (match) {
    const rest = trimmed.slice(match.code.length).trim();
    return `${match.code} ${rest}`;
  }
  return trimmed;
}
