import React, { useEffect, useState } from 'react';
import {
  COUNTRY_DIAL_OPTIONS,
  isValidLocalPhone,
  normalizePhone,
} from '../utils/phone';

interface PhoneNumberInputProps {
  value: string;
  onChange: (normalizedPhone: string) => void;
  required?: boolean;
  placeholder?: string;
  id?: string;
}

/**
 * Reusable international phone input supporting India (+91), Gulf/UAE,
 * US/Canada, UK, Singapore, Australia, Europe, plus custom +Code entry.
 */
export const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
  value,
  onChange,
  required = true,
  placeholder = 'Mobile / WhatsApp number',
  id,
}) => {
  const detectInitial = (): {
    dialCode: string;
    isOther: boolean;
    local: string;
  } => {
    const trimmed = (value || '').trim();
    if (!trimmed.startsWith('+')) {
      return {
        dialCode: '+91',
        isOther: false,
        local: trimmed.replace(/\D/g, ''),
      };
    }
    const matched = COUNTRY_DIAL_OPTIONS.find((opt) =>
      trimmed.startsWith(opt.code)
    );
    if (matched) {
      return {
        dialCode: matched.code,
        isOther: false,
        local: trimmed.slice(matched.code.length).replace(/\D/g, ''),
      };
    }
    // Generic custom +XXX parsing (1-3 digit country code fallback)
    const digits = trimmed.replace(/\D/g, '');
    return {
      dialCode: `+${digits.slice(0, 3)}`,
      isOther: true,
      local: digits.slice(3),
    };
  };

  const initial = detectInitial();
  const [selectedDial, setSelectedDial] = useState(
    initial.isOther ? 'OTHER' : initial.dialCode
  );
  const [customDial, setCustomDial] = useState(
    initial.isOther ? initial.dialCode : '+'
  );
  const [localDigits, setLocalDigits] = useState(initial.local);

  const activeDialCode = selectedDial === 'OTHER' ? customDial : selectedDial;

  // Keep internal dial/digits synced if parent resets or prefills `value`
  useEffect(() => {
    const currentEmitted = localDigits
      ? normalizePhone(localDigits, activeDialCode)
      : '';
    if ((value || '') !== currentEmitted) {
      const parsed = detectInitial();
      setSelectedDial(parsed.isOther ? 'OTHER' : parsed.dialCode);
      setCustomDial(parsed.isOther ? parsed.dialCode : '+');
      setLocalDigits(parsed.local);
    }
  }, [value]);

  const emitChange = (nextLocal: string, nextDial: string) => {
    const cleanLocal = nextLocal.replace(/\D/g, '').slice(0, 14);
    if (!cleanLocal) {
      onChange('');
      return;
    }
    onChange(normalizePhone(cleanLocal, nextDial));
  };

  const handleDialSelect = (val: string) => {
    setSelectedDial(val);
    const dial = val === 'OTHER' ? customDial : val;
    emitChange(localDigits, dial);
  };

  const handleCustomDialChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    const formatted = `+${digits}`;
    setCustomDial(formatted);
    emitChange(localDigits, formatted);
  };

  const handleLocalChange = (raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(0, 14);
    setLocalDigits(clean);
    emitChange(clean, activeDialCode);
  };

  const isIndia = activeDialCode === '+91';
  const valid =
    !localDigits || isValidLocalPhone(localDigits, activeDialCode);

  return (
    <div className="space-y-1.5">
      <div className="flex items-stretch overflow-hidden rounded-xl border border-[#EFE4DA] bg-white focus-within:border-[#681026]">
        <select
          aria-label="Country dial code"
          value={selectedDial}
          onChange={(e) => handleDialSelect(e.target.value)}
          className="max-w-[126px] shrink-0 border-r border-[#EFE4DA] bg-[#FDF9F4] px-2.5 py-2.5 text-xs font-semibold text-[#681026] outline-none"
        >
          {COUNTRY_DIAL_OPTIONS.map((opt) => (
            <option key={`${opt.country}-${opt.code}`} value={opt.code}>
              {opt.flag} {opt.code} {opt.country}
            </option>
          ))}
          <option value="OTHER">🌐 Other (+)</option>
        </select>

        {selectedDial === 'OTHER' && (
          <input
            type="tel"
            inputMode="numeric"
            aria-label="Custom country dial code"
            value={customDial}
            onChange={(e) => handleCustomDialChange(e.target.value)}
            placeholder="+Code"
            className="w-16 shrink-0 border-r border-[#EFE4DA] bg-[#FDF9F4]/60 px-2 py-2.5 text-center text-xs font-semibold text-[#681026] outline-none"
          />
        )}

        <input
          id={id}
          required={required}
          type="tel"
          inputMode="numeric"
          maxLength={isIndia ? 10 : 14}
          value={localDigits}
          onChange={(e) => handleLocalChange(e.target.value)}
          placeholder={isIndia ? '10-digit mobile number' : placeholder}
          className="min-w-0 flex-1 px-3 py-2.5 text-sm text-[#681026] outline-none"
        />
      </div>
      {!valid && (
        <p className="text-[11px] font-medium text-amber-700">
          {isIndia
            ? 'Enter 10 digits for India (+91).'
            : 'Enter valid country code & 6–14 mobile digits.'}
        </p>
      )}
    </div>
  );
};
