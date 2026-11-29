
import { describe, expect, it, vi } from 'vitest';
import {
  explainAvailability,
  mockAdapter,
  type ExplainInput,
} from './explain';

const base: ExplainInput = {
  roomLabel: 'Room A-101',
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'available',
};

describe('Explain availability', () => {
  it('E1 F2: explains an available room', async () => {
    const result = await explainAvailability(base);
    expect(result.explanation).toContain(
      'The room is available'
    );
  });

  it('E2 F2: explains an overlapping booking', async () => {
    const result = await explainAvailability({
      ...base,
      isAvailable: false,
      reasonCode: 'overlap',
    });

    expect(result.explanation).toContain('overlaps');
  });

  it('E3 F2: explains a blocked room', async () => {
    const result = await explainAvailability({
      ...base,
      isAvailable: false,
      reasonCode: 'room_blocked',
    });

    expect(result.explanation).toContain('blocked');
  });

  it('E4 F2: explains an invalid time range', async () => {
    const result = await explainAvailability({
      ...base,
      start: '12:00',
      end: '11:00',
      isAvailable: false,
      reasonCode: 'invalid_time',
    });

    expect(result.explanation).toContain('invalid');
  });

  it('E5 F2: explains a past time', async () => {
    const result = await explainAvailability({
      ...base,
      isAvailable: false,
      reasonCode: 'past_time',
    });

    expect(result.explanation).toContain('passed');
  });

  it('E6 F3: rejects an empty room label', async () => {
    const adapter = vi.fn(mockAdapter);

    await expect(
      explainAvailability(
        { ...base, roomLabel: '' },
        adapter
      )
    ).rejects.toThrow('Invalid explanation input');

    expect(adapter).not.toHaveBeenCalled();
  });

  it('E7 F3: rejects an overly long room label', async () => {
    const adapter = vi.fn(mockAdapter);

    await expect(
      explainAvailability(
        { ...base, roomLabel: 'A'.repeat(61) },
        adapter
      )
    ).rejects.toThrow('Invalid explanation input');

    expect(adapter).not.toHaveBeenCalled();
  });

  it('E8 F4: uses fallback after timeout', async () => {
    const slowAdapter = () =>
      new Promise<unknown>(() => {});

    const result = await explainAvailability(
      base,
      slowAdapter,
      20
    );

    expect(result.explanation).toBe(
      'The room is available for the requested time.'
    );
  });

  it('E9 F4: uses fallback after API failure', async () => {
    const failingAdapter = async () => {
      throw new Error('API unavailable');
    };

    const result = await explainAvailability(
      base,
      failingAdapter
    );

    expect(result.explanation).toBe(
      'The room is available for the requested time.'
    );
  });

  it('F2: rejects a contradictory explanation', async () => {
    const adapter = async () => ({
      explanation: 'The room is unavailable.',
    });

    const result = await explainAvailability(base, adapter);

    expect(result.explanation).toBe(
      'The room is available for the requested time.'
    );
  });

  it('F2: rejects invented booking details', async () => {
    const adapter = async () => ({
      explanation: 'The room is available at 15:00.',
    });

    const result = await explainAvailability(base, adapter);

    expect(result.explanation).toBe(
      'The room is available for the requested time.'
    );
  });

  it('F3: rejects malformed time', async () => {
    await expect(
      explainAvailability({ ...base, start: '99:99' })
    ).rejects.toThrow('Invalid explanation input');
  });

  it('F2: rejects an overly long output', async () => {
    const adapter = async () => ({
      explanation: 'A'.repeat(281),
    });

    const result = await explainAvailability(base, adapter);

    expect(result.explanation).toBe(
      'The room is available for the requested time.'
    );
  });
});
