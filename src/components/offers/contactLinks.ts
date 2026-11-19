import { normalizePhone } from '@/utils/phone';

/**
 * A stored phone to the international digits wa.me expects (9665…, 2010…), or null (NAB-151).
 * New numbers are saved as E.164; legacy rows may hold an Egyptian 01xxxxxxxxx or a bare 201xxxxxxxxx,
 * so digits without + or 00 are also tried as an international number.
 */
export function toWhatsAppNumber(phone: string): string | null {
  const e164 = normalizePhone(phone) ?? (/^[1-9][\d\s\-()]*$/.test(phone.trim()) ? normalizePhone(`+${phone.trim()}`) : null);
  return e164 ? e164.slice(1) : null;
}

export function whatsAppLink(phone: string): string | null {
  const number = toWhatsAppNumber(phone);
  return number ? `https://wa.me/${number}` : null;
}
