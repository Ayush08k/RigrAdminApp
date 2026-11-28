import { sanitizeContent, containsPhoneNumber, MASKED_PHONE_NOTICE } from '../src/services/moderation';

describe('RIGR Moderation & Trust Engine (Features 18 & 19)', () => {
  describe('Indian Phone Number Masking (Feature 19)', () => {
    test('masks standard 10-digit Indian numbers starting with 6, 7, 8, 9', () => {
      const input = 'Call my driver at 9876543210 for crane delivery.';
      const res = sanitizeContent(input);
      expect(res.hasPhone).toBe(true);
      expect(res.sanitized).toContain(MASKED_PHONE_NOTICE);
      expect(res.sanitized).not.toContain('9876543210');
    });

    test('masks +91 prefixed and spaced phone numbers', () => {
      const input = 'Site engineer contact is +91 98201 54321 urgently';
      const res = sanitizeContent(input);
      expect(res.hasPhone).toBe(true);
      expect(res.sanitized).toContain(MASKED_PHONE_NOTICE);
      expect(res.sanitized).not.toContain('98201');
    });

    test('masks dot-delimited or hyphenated numbers', () => {
      const input = 'Reach us at 98765.43210 or 9876-543-210';
      const res = sanitizeContent(input);
      expect(res.hasPhone).toBe(true);
      expect(res.sanitized).toContain(MASKED_PHONE_NOTICE);
    });

    test('masks spelled-out digit sequences', () => {
      const input = 'My number is nine eight seven six five four three two one zero';
      const res = sanitizeContent(input);
      expect(res.hasPhone).toBe(true);
      expect(res.sanitized).toContain(MASKED_PHONE_NOTICE);
    });

    test('does NOT falsely mask legitimate machine specs or rates', () => {
      const input = 'Tata Hitachi EX200 LC with 133 HP engine, 20.5 Ton operating weight, rate is 14000 per day';
      const res = sanitizeContent(input);
      expect(res.hasPhone).toBe(false);
      expect(res.sanitized).toBe(input);
    });

    test('containsPhoneNumber returns true when digits pattern exists', () => {
      expect(containsPhoneNumber('Need piling rig call 9876543210')).toBe(true);
      expect(containsPhoneNumber('Need piling rig in Manesar')).toBe(false);
    });
  });

  describe('Profanity Filter (Feature 18)', () => {
    test('censors English and Hindi abusive terms with asterisks', () => {
      const input = 'You are a scammer and harami';
      const res = sanitizeContent(input);
      expect(res.hasProfanity).toBe(true);
      expect(res.sanitized).not.toContain('scammer');
      expect(res.sanitized).not.toContain('harami');
      expect(res.sanitized).toContain('*******');
      expect(res.sanitized).toContain('******');
    });

    test('handles clean polite equipment discussion without false flags', () => {
      const input = 'Good morning, please share maintenance checklist for JCB backhoe loader';
      const res = sanitizeContent(input);
      expect(res.hasProfanity).toBe(false);
      expect(res.sanitized).toBe(input);
    });
  });
});
