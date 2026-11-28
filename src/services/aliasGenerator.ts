/**
 * Auto-Assigned Display Names Generator (Feature 20)
 * Generates machinery-themed, memorable aliases for equipment owners
 * to ensure anonymity and avoid platform disintermediation.
 */

const ADJECTIVES = [
  'Iron', 'Mighty', 'Turbo', 'Heavy', 'Swift', 'Titan', 'Dynamic', 
  'Prime', 'Rugged', 'Apex', 'Solid', 'Forceful', 'Thunder', 'Rapid', 
  'Alpha', 'Grand', 'Sturdy', 'Ultra', 'Core', 'Vanguard'
];

const EQUIPMENT_NOUNS = [
  'Crane', 'Piler', 'Excavator', 'Rig', 'Dozer', 'Roller', 
  'Loader', 'Grader', 'Dumper', 'Breaker', 'Boom', 'Hauler',
  'Carrier', 'Operator', 'Pipelayer', 'Compactor'
];

/**
 * Generate a single unique random alias e.g. "IronCrane42"
 */
export function generateAlias(): string {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = EQUIPMENT_NOUNS[Math.floor(Math.random() * EQUIPMENT_NOUNS.length)];
  const num = Math.floor(Math.random() * 90 + 10); // 10 to 99
  return `${adj}${noun}${num}`;
}

/**
 * Generate a set of unique alias options for the user to choose from during onboarding
 */
export function generateAliasOptions(count: number = 5): string[] {
  const options = new Set<string>();
  let attempts = 0;
  while (options.size < count && attempts < 50) {
    options.add(generateAlias());
    attempts++;
  }
  return Array.from(options);
}
