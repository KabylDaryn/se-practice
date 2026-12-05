
import type { ReasonCode } from './booking';
export const SYSTEM_INSTRUCTION =
  'Explain the deterministic availability result in no more than two sentences and 280 characters. Never change isAvailable, contradict reasonCode, invent booking details, or mention times outside the provided input.';

export type ExplainInput = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: ReasonCode;
};

export type ExplainOutput = {
  explanation: string;
};

export type ExplainAdapter = (
  input: ExplainInput
) => Promise<unknown>;

const messages: Record<ReasonCode, string> = {
  available: 'The room is available for the requested time.',
  invalid_time: 'The room is unavailable because the requested time is invalid.',
  past_time: 'The room is unavailable because the start time has already passed or equals the current time.',
  too_long: 'The room is unavailable because the requested duration exceeds 120 minutes.',
  room_blocked: 'The room is unavailable because it is blocked.',
  overlap: 'The room is unavailable because the requested time overlaps an existing booking.',
};
const alternativeMessages: Record<ReasonCode, string> = {
  available: 'The room is available because no booking conflicts.',
  invalid_time: 'The requested time range is invalid.',
  past_time: 'The requested start time must be after the current time.',
  too_long: 'The requested booking exceeds the 120-minute limit.',
  room_blocked: 'The room cannot be booked because it is blocked.',
  overlap: 'The room cannot be booked because of an existing overlapping booking.',
};

function validTime(value: unknown): boolean {
  return (
    typeof value === 'string' &&
    /^(?:[01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(value)
  );
}

export function validateInput(input: ExplainInput): boolean {
  return (
    input !== null &&
    typeof input === 'object' &&
    typeof input.roomLabel === 'string' &&
    input.roomLabel.trim().length >= 1 &&
    input.roomLabel.trim().length <= 60 &&
    validTime(input.start) &&
    validTime(input.end) &&
    typeof input.isAvailable === 'boolean' &&
    Object.prototype.hasOwnProperty.call(
      messages,
      input.reasonCode
    ) &&
    input.isAvailable === (input.reasonCode === 'available')
  );
}

export function fallback(input: ExplainInput): ExplainOutput {
  return {
    explanation: messages[input.reasonCode],
  };
}

export const mockAdapter: ExplainAdapter = async (input) => {
  return {
    explanation: messages[input.reasonCode],
  };
};

function validateOutput(
  output: unknown,
  input: ExplainInput
): output is ExplainOutput {
  if (!output || typeof output !== 'object') {
    return false;
  }

  const text = (output as ExplainOutput).explanation;

  if (typeof text !== 'string') return false;
  if (text.trim().length === 0 || text.length > 280) {
    return false;
  }

  // Only approved explanations are accepted.
  // This prevents contradictory or invented booking details.
    const normalized = text.trim();

    return (
    normalized === messages[input.reasonCode] ||
    normalized === alternativeMessages[input.reasonCode]
    );
}

export async function explainAvailability(
  input: ExplainInput,
  adapter: ExplainAdapter = mockAdapter,
  timeoutMs = 1000
): Promise<ExplainOutput> {
  if (!validateInput(input)) {
    throw new Error('Invalid explanation input.');
  }
  if (
  !Number.isInteger(timeoutMs) ||
  timeoutMs <= 0 ||
  timeoutMs > 2147483647
) {
  throw new Error('Invalid timeout configuration.');
}

  const safeInput = {
    ...input,
    roomLabel: input.roomLabel.trim(),
  };

  let timer: ReturnType<typeof setTimeout> | undefined;

  try {
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Explanation timeout'));
      }, timeoutMs);
    });

    const output = await Promise.race([
      adapter({ ...safeInput }),
      timeout,
    ]);

    if (!validateOutput(output, safeInput)) {
      return fallback(safeInput);
    }

    return output;
  } catch {
    return fallback(safeInput);
  } finally {
    if (timer !== undefined) {
      clearTimeout(timer);
    }
  }
}
