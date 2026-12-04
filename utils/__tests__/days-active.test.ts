import { getDaysActive } from '../days-active';

const NOW = new Date('2026-11-08T12:00:00Z');

describe('getDaysActive', () => {
  it('counts whole days since joining', () => {
    expect(getDaysActive('2026-11-01T12:00:00Z', NOW)).toBe(7);
  });

  it('stops counting on the day an inactive student left (regression: it kept growing)', () => {
    expect(getDaysActive('2026-05-01T12:00:00Z', NOW, '2026-05-06T12:00:00Z')).toBe(5);
  });

  it('is 0 for future, missing or invalid dates', () => {
    expect(getDaysActive('2026-12-01T00:00:00Z', NOW)).toBe(0);
    expect(getDaysActive(undefined, NOW)).toBe(0);
    expect(getDaysActive('not a date', NOW)).toBe(0);
  });
});
