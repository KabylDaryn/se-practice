import { describe, expect, it } from 'vitest';
import { BOOKINGS, checkAvailability, type AvailabilityInput } from './availability';
import type { ReasonCode } from './booking';

const cases: [string, string, string, boolean, ReasonCode][] = [
  ['T1', '11:30', '60', false, 'available'],
  ['T2', '10:30', '60', false, 'overlap'],
  ['T3', '11:30', '60', true, 'room_blocked'],
  ['T4', '11:30', '0', false, 'invalid_time'],
  ['T5', '11:30', '121', false, 'too_long'],
  ['T6', '08:00', '30', false, 'past_time'],
  ['T7', '13:00', '60', false, 'available'],
];
function input(start: string, durationMinutes: string, roomBlocked = false): AvailabilityInput {
  return { start, durationMinutes, roomBlocked, now: '09:00', bookings: BOOKINGS };
}

describe('Week 12 shared contract', () => {
  it.each(cases)('%s: %s, %s minutes, blocked=%s -> %s', (_id, start, duration, blocked, expected) => {
    const result = checkAvailability(input(start, duration, blocked));
    expect(result.reasonCode).toBe(expected);
    expect(result.isAvailable).toBe(expected === 'available');
    expect(result.message.trim()).not.toBe('');
  });
  it('T8: bookings unchanged after T1–T7', () => {
    const expected = [{ start: 600, end: 660 }, { start: 840, end: 900 }];
    const bookings = expected.map(b => ({ ...b }));
    for (const [, start, duration, blocked] of cases) {
      checkAvailability({ ...input(start, duration, blocked), bookings });
      expect(bookings).toEqual(expected);
      expect(BOOKINGS).toEqual(expected);
    }
  });
  it.each(['abc', '-5', '1.5', '', 'NaN', 'Infinity'])('rejects invalid duration %s', duration => {
    expect(checkAvailability(input('11:30', duration)).reasonCode).toBe('invalid_time');
  });
  it('rejects malformed times and after-midnight end', () => {
    expect(checkAvailability(input('11:99', '60')).reasonCode).toBe('invalid_time');
    expect(checkAvailability(input('23:30', '31')).reasonCode).toBe('invalid_time');
    expect(checkAvailability(input('23:30', '30')).reasonCode).toBe('available');
  });
  it('keeps rule priority for overlapping invalid conditions', () => {
    expect(checkAvailability(input('08:00', '0', true)).reasonCode).toBe('invalid_time');
    expect(checkAvailability(input('08:00', '121', true)).reasonCode).toBe('past_time');
    expect(checkAvailability(input('10:00', '121', true)).reasonCode).toBe('too_long');
    expect(checkAvailability(input('10:00', '60', true)).reasonCode).toBe('room_blocked');
  });
  it('checks B2 as well as B1', () => {
    expect(checkAvailability(input('14:30', '15')).reasonCode).toBe('overlap');
  });
});
