// Mobile numbers for Gulf families and the (mostly Egyptian) educators who teach them remotely (NAB-151).
// Every phone and WhatsApp number is validated and stored as E.164 (+9665…, +2010…).

interface MobileRule {
  code: string;
  /** National significant number, without the country code or a trunk 0. */
  national: RegExp;
  /**
   * Whether the local form with a trunk 0 is accepted. Only Egypt's 01x… is: Saudi and UAE mobiles
   * share 05x… (050, 054, 055, 056, 058 exist in both), and the others have no trunk 0.
   */
  localWithZero: boolean;
}

const MOBILE_RULES: MobileRule[] = [
  { code: '966', national: /^5\d{8}$/, localWithZero: false }, // Saudi Arabia
  { code: '971', national: /^5\d{8}$/, localWithZero: false }, // UAE
  { code: '965', national: /^[569]\d{7}$/, localWithZero: false }, // Kuwait
  { code: '974', national: /^[3567]\d{7}$/, localWithZero: false }, // Qatar
  { code: '973', national: /^[36]\d{7}$/, localWithZero: false }, // Bahrain
  { code: '968', national: /^[79]\d{7}$/, localWithZero: false }, // Oman
  { code: '20', national: /^1[0125]\d{8}$/, localWithZero: true }, // Egypt
];

// ‎ (left-to-right mark) keeps "+966" from being reordered inside the Arabic sentence.
export const PHONE_ERROR = 'رقم الجوال غير صحيح — أدخله مع رمز الدولة مثل ‎+966 5x xxx xxxx';
export const WHATSAPP_ERROR = 'رقم الواتساب غير صحيح — أدخله مع رمز الدولة مثل ‎+966 5x xxx xxxx';
export const PHONE_PLACEHOLDER = '+966 5x xxx xxxx';

const ARABIC_INDIC_ZERO = 0x0660; // ٠
const EXTENDED_ARABIC_ZERO = 0x06f0; // ۰ (Persian/Urdu keyboards)

function toLatinDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (d) => {
    const code = d.charCodeAt(0);
    return String(code - (code >= EXTENDED_ARABIC_ZERO ? EXTENDED_ARABIC_ZERO : ARABIC_INDIC_ZERO));
  });
}

/**
 * A Gulf (SA, AE, KW, QA, BH, OM) or Egyptian mobile as E.164, or null if it is not one.
 * Accepts +CC… or 00CC… (with or without one trunk 0 after the code), and the local 01x… form for Egypt (existing educators). Spaces, dashes,
 * dots, parentheses and direction/bidi control marks are ignored and Arabic-Indic digits are converted. Gulf
 * numbers need their country code: a local 05x… could be Saudi or Emirati, and a bare 8-digit number
 * could be any of KW/QA/BH/OM.
 */
export function normalizePhone(input: string | null | undefined): string | null {
  if (!input) return null;
  // Direction marks (LRM/RLM, ALM), bidi embeddings/overrides and isolates come along when a number is
  // copied out of Arabic text; they are invisible, so drop them with the separators.
  const compact = toLatinDigits(input).replace(/[\s\-().\u200E\u200F\u061C\u202A-\u202E\u2066-\u2069]/g, '');

  let international: string;
  if (/^\+\d+$/.test(compact)) international = compact.slice(1);
  else if (/^00\d+$/.test(compact)) international = compact.slice(2);
  else if (/^0\d+$/.test(compact)) {
    const national = compact.slice(1);
    const rule = MOBILE_RULES.find((r) => r.localWithZero && r.national.test(national));
    return rule ? `+${rule.code}${national}` : null;
  } else return null;

  for (const rule of MOBILE_RULES) {
    if (!international.startsWith(rule.code)) continue;
    const rest = international.slice(rule.code.length);
    if (rule.national.test(rest)) return `+${rule.code}${rest}`;
    // A single trunk 0 typed after the country code (+966 050…, +20 010…) is dropped.
    if (rest.startsWith('0') && rule.national.test(rest.slice(1))) return `+${rule.code}${rest.slice(1)}`;
  }
  return null;
}
