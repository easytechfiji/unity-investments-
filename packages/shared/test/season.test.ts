import { describe, expect, it } from 'vitest';
import { resolveSeason } from '../src/season.js';

describe('resolveSeason', () => {
  it('follows the Fiji date when set to auto', () => {
    expect(resolveSeason('auto', new Date('2026-12-01T00:00:00+12:00'))).toBe('christmas');
    expect(resolveSeason('auto', new Date('2026-12-31T23:59:00+12:00'))).toBe('christmas');
    expect(resolveSeason('auto', new Date('2027-01-01T00:00:00+12:00'))).toBe('new-year');
    expect(resolveSeason('auto', new Date('2027-01-10T23:59:00+12:00'))).toBe('new-year');
    expect(resolveSeason('auto', new Date('2027-01-11T00:00:00+12:00'))).toBeNull();
    expect(resolveSeason('auto', new Date('2026-11-30T23:59:00+12:00'))).toBeNull();
  });

  it('uses Fiji time, not UTC', () => {
    // 30 November 13:00 UTC is already 1 December in Fiji.
    expect(resolveSeason('auto', new Date('2026-11-30T13:00:00Z'))).toBe('christmas');
    // 31 December 13:00 UTC is already New Year's Day in Fiji.
    expect(resolveSeason('auto', new Date('2026-12-31T13:00:00Z'))).toBe('new-year');
  });

  it('obeys a fixed choice whatever the date', () => {
    const july = new Date('2026-07-15T12:00:00Z');
    expect(resolveSeason('christmas', july)).toBe('christmas');
    expect(resolveSeason('new-year', july)).toBe('new-year');
    expect(resolveSeason('off', new Date('2026-12-25T12:00:00Z'))).toBeNull();
  });
});
