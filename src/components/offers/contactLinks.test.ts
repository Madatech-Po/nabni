import { describe, expect, it } from 'vitest';
import { toWhatsAppNumber, whatsAppLink } from './contactLinks';

describe('toWhatsAppNumber', () => {
  it.each([
    // E.164 as saved since NAB-151
    ['+966501234567', '966501234567'],
    ['+971551234567', '971551234567'],
    ['+96550012345', '96550012345'],
    ['+97433123456', '97433123456'],
    ['+97336123456', '97336123456'],
    ['+96891234567', '96891234567'],
    ['+201012345678', '201012345678'],
    // legacy Egyptian rows
    ['01012345678', '201012345678'],
    ['010 1234 5678', '201012345678'],
    ['201012345678', '201012345678'],
  ])('turns %s into %s', (phone, expected) => {
    expect(toWhatsAppNumber(phone)).toBe(expected);
  });

  it.each(['', '12345', '0101234567', '0201012345678', '0501234567', '+966401234567', 'abc'])('rejects %j', (phone) => {
    expect(toWhatsAppNumber(phone)).toBeNull();
  });
});

describe('whatsAppLink', () => {
  it('builds a wa.me link, or nothing for an unusable number', () => {
    expect(whatsAppLink('+966501234567')).toBe('https://wa.me/966501234567');
    expect(whatsAppLink('01012345678')).toBe('https://wa.me/201012345678');
    expect(whatsAppLink('abc')).toBeNull();
  });
});
