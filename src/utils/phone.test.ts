import { describe, expect, it } from 'vitest';
import { normalizePhone } from './phone';

// [country, input, expected E.164]
const VALID: [string, string, string][] = [
  // Saudi Arabia: +966 5x xxx xxxx
  ['SA', '+966501234567', '+966501234567'],
  ['SA', '00966501234567', '+966501234567'],
  ['SA', '+966 50 123 4567', '+966501234567'],
  ['SA', '+٩٦٦٥٠١٢٣٤٥٦٧', '+966501234567'],
  // UAE: +971 5x xxx xxxx
  ['AE', '+971551234567', '+971551234567'],
  ['AE', '00971-55-123-4567', '+971551234567'],
  ['AE', '+(971) 55 123 4567', '+971551234567'],
  ['AE', '٠٠٩٧١٥٥١٢٣٤٥٦٧', '+971551234567'],
  // Kuwait: 8 digits starting 5/6/9
  ['KW', '+96550012345', '+96550012345'],
  ['KW', '0096560012345', '+96560012345'],
  ['KW', '+965 9001 2345', '+96590012345'],
  ['KW', '+٩٦٥٦٠٠١٢٣٤٥', '+96560012345'],
  // Qatar: 8 digits starting 3/5/6/7
  ['QA', '+97433123456', '+97433123456'],
  ['QA', '0097455123456', '+97455123456'],
  ['QA', '+974 6612 3456', '+97466123456'],
  ['QA', '+974 7712 3456', '+97477123456'],
  ['QA', '+٩٧٤٣٣١٢٣٤٥٦', '+97433123456'],
  // Bahrain: 8 digits starting 3/6
  ['BH', '+97336123456', '+97336123456'],
  ['BH', '0097366123456', '+97366123456'],
  ['BH', '+٩٧٣٣٦١٢٣٤٥٦', '+97336123456'],
  // Oman: 8 digits starting 7/9
  ['OM', '+96891234567', '+96891234567'],
  ['OM', '0096871234567', '+96871234567'],
  ['OM', '+٩٦٨٩١٢٣٤٥٦٧', '+96891234567'],
  // Egypt: 01[0125] + 8 digits, local form allowed
  ['EG', '01012345678', '+201012345678'],
  ['EG', '0111 234 5678', '+201112345678'],
  ['EG', '01212345678', '+201212345678'],
  ['EG', '01512345678', '+201512345678'],
  ['EG', '+201012345678', '+201012345678'],
  ['EG', '00201012345678', '+201012345678'],
  ['EG', '٠١٠١٢٣٤٥٦٧٨', '+201012345678'],
  ['EG', '۰۱۰۱۲۳۴۵۶۷۸', '+201012345678'],
];

// [country, input, why]
const INVALID: [string, string, string][] = [
  ['SA', '+966401234567', 'wrong prefix'],
  ['SA', '+96650123456', 'too short'],
  ['SA', '+9665012345678', 'too long'],
  ['SA', '+966112345678', 'Riyadh landline'],
  ['SA', '0501234567', 'local 05 form is ambiguous (SA or AE)'],
  ['SA', '966501234567', 'no + or 00'],
  ['AE', '+971451234567', 'Dubai landline'],
  ['AE', '+97155123456', 'too short'],
  ['KW', '50012345', 'bare 8 digits: needs the country code'],
  ['KW', '+96520012345', 'landline'],
  ['KW', '+9655001234', 'too short'],
  ['QA', '+97444123456', 'landline'],
  ['QA', '+974331234567', 'too long'],
  ['BH', '+97317123456', 'landline'],
  ['BH', '36123456', 'bare 8 digits'],
  ['OM', '+96824123456', 'landline'],
  ['OM', '+9689123456', 'too short'],
  ['EG', '01312345678', 'wrong prefix'],
  ['EG', '0101234567', 'too short'],
  ['EG', '010123456789', 'too long'],
  ['EG', '+20223456789', 'Cairo landline'],
  ['EG', '1012345678', 'missing 0'],
  ['-', '', 'empty'],
  ['-', 'abc', 'garbage'],
  ['-', '+', 'only +'],
  ['-', '+1 202 555 0100', 'unsupported country'],
  ['-', '+966 50x 123 4567', 'letters inside'],
  ['-', '0+966501234567', 'misplaced +'],
];

describe('normalizePhone', () => {
  it.each(VALID)('%s: accepts %j as %s', (_country, input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });

  it.each(INVALID)('%s: rejects %j (%s)', (_country, input) => {
    expect(normalizePhone(input)).toBeNull();
  });

  it('rejects null and undefined', () => {
    expect(normalizePhone(null)).toBeNull();
    expect(normalizePhone(undefined)).toBeNull();
  });

  it('ignores direction marks pasted around a number', () => {
    expect(normalizePhone('‎+966 50 123 4567‏')).toBe('+966501234567');
  });
});
