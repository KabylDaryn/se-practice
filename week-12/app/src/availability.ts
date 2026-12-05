import { availabilityReason, type ReasonCode } from './booking';
import { parseDuration, parseTime } from './validation';

type Interval = { readonly start: number; readonly end: number };
export const BOOKINGS: readonly Interval[] = Object.freeze([
  Object.freeze({ start: 600, end: 660 }),
  Object.freeze({ start: 840, end: 900 }),
]);

export type AvailabilityInput = {
  start: string;
  durationMinutes: string;
  roomBlocked: boolean;
  now: string;
  bookings: readonly Interval[];
};

export type AvailabilityResult = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
};

const messages: Record<ReasonCode, string> = {
  invalid_time: 'Enter valid HH:MM times and a positive whole duration that ends by 24:00.',
  past_time: 'Choose a start time later than now.',
  too_long: 'A booking can last at most 120 minutes.',
  room_blocked: 'Room A-101 is blocked.',
  overlap: 'The requested time overlaps an existing booking.',
  available: 'Room A-101 is available for the requested time.',
};

function result(reasonCode: ReasonCode): AvailabilityResult {
  return { isAvailable: reasonCode === 'available', reasonCode, message: messages[reasonCode] };
}

export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  const start = parseTime(input.start);
  const now = parseTime(input.now);
  const duration = parseDuration(input.durationMinutes);
  if (start === null || now === null || duration === null || start + duration > 1440) {
    return result('invalid_time');
  }
  // Reuse the unchanged Week 11 booking rules and their priority order.
  return result(availabilityReason({
    start, end: start + duration, now, blocked: input.roomBlocked,
    bookings: input.bookings.map(b => ({ ...b })),
  }));
}

export function formatTime(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
