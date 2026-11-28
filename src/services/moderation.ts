/**
 * RIGR Content Trust & Moderation Engine
 * 1. Blocks / masks mobile numbers in Indian formats and obfuscations (Feature 19)
 * 2. Censors abusive language / profanity in English, Hindi, and Hinglish (Feature 18)
 */

export const MASKED_PHONE_NOTICE = '[🔒 Contact Number Removed for Platform Safety]';

// Regex patterns to detect Indian mobile numbers in various formats
const INDIAN_PHONE_PATTERNS: RegExp[] = [
  // 1. Standard 10-digit Indian numbers starting with 6-9, with optional +91 or 0 prefix and separators
  /(?:(?:\+|0{0,2})91[\s.-]*)?[6-9]\d{1}[\s.-]*\d{4}[\s.-]*\d{4}\b/g,
  
  // 2. Continuous 10 digits starting with 6-9
  /\b[6-9]\d{9}\b/g,

  // 3. Spaced digits: e.g. 9 8 7 6 5 4 3 2 1 0 or 98 765 43210
  /\b[6-9](?:[\s.-]*\d){9}\b/g,

  // 4. Dot-delimited or hyphen-delimited numbers: e.g. 98765.43210 or 9876-543-210
  /[6-9]\d{2,4}[\s]*(?:dot|\.|\-|\*)[\s]*\d{3,6}\b/gi,

  // 5. English spelled-out digit sequences (at least 7 spelled digits in a row)
  /\b(?:zero|one|two|three|four|five|six|seven|eight|nine)(?:[\s,-]+(?:zero|one|two|three|four|five|six|seven|eight|nine)){6,}\b/gi
];

// Dictionary of profanities / abusive keywords (English, Hindi transliterated & Devanagari)
const PROFANITY_WORDS = [
  // English common profanities
  'bastard', 'asshole', 'bitch', 'fuck', 'shit', 'scammer', 'fraudster', 'idiot',
  // Hindi transliterated (Hinglish)
  'chutiya', 'harami', 'kamina', 'madarchod', 'bhenchod', 'gaandu', 'saala', 'kutta', 'bhadwa', 'laude', 'lodu',
  // Hindi Devanagari
  'चूतिया', 'हरामी', 'कमीना', 'मादरचोद', 'भेनचोद', 'गांडू', 'साला', 'कुत्ता', 'भड़वा'
];

// Word boundary regex generator for profanities
const PROFANITY_REGEX = new RegExp(
  PROFANITY_WORDS.map(w => `\\b${w}\\b`).join('|'),
  'gi'
);

export interface ModerationResult {
  sanitized: string;
  hasPhone: boolean;
  hasProfanity: boolean;
  detectedCount: number;
}

/**
 * Check if text contains any mobile number patterns (useful for real-time live input warnings)
 */
export function containsPhoneNumber(text: string): boolean {
  if (!text || text.trim().length < 8) return false;
  return INDIAN_PHONE_PATTERNS.some(regex => {
    regex.lastIndex = 0;
    return regex.test(text);
  });
}

/**
 * Sanitize text by masking phone numbers and censoring abusive words
 */
export function sanitizeContent(rawText: string): ModerationResult {
  if (!rawText) {
    return { sanitized: '', hasPhone: false, hasProfanity: false, detectedCount: 0 };
  }

  let sanitized = rawText;
  let hasPhone = false;
  let hasProfanity = false;
  let detectedCount = 0;

  // 1. Phone number sanitization
  for (const pattern of INDIAN_PHONE_PATTERNS) {
    pattern.lastIndex = 0;
    if (pattern.test(sanitized)) {
      hasPhone = true;
      pattern.lastIndex = 0;
      sanitized = sanitized.replace(pattern, (match) => {
        detectedCount++;
        return MASKED_PHONE_NOTICE;
      });
    }
  }

  // 2. Profanity sanitization
  PROFANITY_REGEX.lastIndex = 0;
  if (PROFANITY_REGEX.test(sanitized)) {
    hasProfanity = true;
    PROFANITY_REGEX.lastIndex = 0;
    sanitized = sanitized.replace(PROFANITY_REGEX, (match) => {
      return '*'.repeat(match.length);
    });
  }

  return {
    sanitized,
    hasPhone,
    hasProfanity,
    detectedCount
  };
}
