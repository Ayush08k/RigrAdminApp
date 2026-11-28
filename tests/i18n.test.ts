import en from '../src/locales/en.json';
import hi from '../src/locales/hi.json';

describe('Bilingual Localization (English & Hindi Screen Set)', () => {
  function getNestedKeys(obj: any, prefix = ''): string[] {
    return Object.keys(obj).reduce((res: string[], el: string) => {
      const name = prefix ? `${prefix}.${el}` : el;
      if (typeof obj[el] === 'object' && obj[el] !== null) {
        res.push(...getNestedKeys(obj[el], name));
      } else {
        res.push(name);
      }
      return res;
    }, []);
  }

  test('ensures 100% key parity between English and Hindi translation dictionaries', () => {
    const enKeys = getNestedKeys(en).sort();
    const hiKeys = getNestedKeys(hi).sort();

    const missingInHi = enKeys.filter(k => !hiKeys.includes(k));
    const missingInEn = hiKeys.filter(k => !enKeys.includes(k));

    expect(missingInHi).toEqual([]);
    expect(missingInEn).toEqual([]);
    expect(hiKeys.length).toBe(enKeys.length);
  });

  test('validates essential heavy machinery terms exist in Hindi dictionary', () => {
    expect(hi.nav.equipment).toBeDefined();
    expect(hi.nav.other).toBe('अन्य');
    expect(en.nav.other).toBe('Other');
    expect(hi.equipment.available).toBe('उपलब्ध');
    expect(hi.equipment.onSite).toBe('साइट पर कार्यरत');
    expect(hi.equipment.underMaintenance).toBe('मरम्मत में');
    expect(hi.equipment.parked).toBe('यार्ड में पार्क');
  });

  test('validates fleet service feature keys exist in Hindi dictionary', () => {
    expect(hi.services.quotesTitle).toBe('कोट्स और निविदाएं');
    expect(hi.services.sparesTitle).toBe('स्पेयर पार्ट्स हब');
    expect(hi.services.sharedTransportTitle).toBe('साझा ट्रेलर परिवहन');
    expect(hi.services.lessonsTitle).toBe('उपकरण सीख और पुरस्कार');
  });
});
