import { generateAlias, generateAliasOptions } from '../src/services/aliasGenerator';

describe('Auto-Assigned Display Names Engine (Feature 20)', () => {
  test('generates valid machinery-themed alias', () => {
    const alias = generateAlias();
    expect(typeof alias).toBe('string');
    expect(alias.length).toBeGreaterThan(6);
    // Should end with 2 digits
    expect(/\d{2}$/.test(alias)).toBe(true);
  });

  test('generates unique options for user dropdown', () => {
    const options = generateAliasOptions(4);
    expect(options.length).toBe(4);
    const uniqueSet = new Set(options);
    expect(uniqueSet.size).toBe(4);
    options.forEach(opt => {
      expect(/\d{2}$/.test(opt)).toBe(true);
    });
  });
});
