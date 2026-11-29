
import { useState } from 'react';
import { canBook, availabilityReason } from './booking';
import {
  explainAvailability,
  mockAdapter,
  type ExplainInput,
} from './explain';

type Interval = { start: number; end: number };
type Room = {
  id: string;
  name: string;
  blocked: boolean;
  bookings: Interval[];
};

const ROOMS: Room[] = [
  {
    id: 'a101',
    name: 'Room A-101',
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
  },
  {
    id: 'b204',
    name: 'Room B-204',
    blocked: false,
    bookings: [],
  },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};

const fmt = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);

  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  const [explainInput, setExplainInput] =
    useState<ExplainInput | null>(null);

  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);

  const room = ROOMS.find(r => r.id === roomId)!;

  function resetDecision() {
    setResult(null);
    setExplainInput(null);
    setExplanation('');
    setError('');
  }

  function check() {
    resetDecision();

    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }

    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);

    if (!(s < e)) {
      setError('The end time must be after the start time.');
      return;
    }

    const request = {
      start: s,
      end: e,
      now: n,
      blocked,
      bookings: room.bookings,
    };

    const ok = canBook(request);
    const reasonCode = availabilityReason(request);

    setResult(ok);

    setExplainInput({
      roomLabel: room.name,
      start: fmt(s),
      end: fmt(e),
      isAvailable: ok,
      reasonCode,
    });
  }

  async function explain() {
    if (!explainInput || loading) return;

    setLoading(true);
    setExplanation('');

    try {
      const adapter = simulateFailure
        ? async () => {
            throw new Error('Simulated API failure');
          }
        : mockAdapter;

      const output = await explainAvailability(
        explainInput,
        adapter,
        1000
      );

      setExplanation(output.explanation);
    } catch {
      setExplanation('Invalid explanation input.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>

      <div className="row">
        <label>
          Room
          <select
            value={roomId}
            disabled={loading}
            onChange={e => {
              setRoomId(e.target.value);
              resetDecision();
            }}
          >
            {ROOMS.map(r => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Current time
          <input
            type="time"
            value={now}
            disabled={loading}
            onChange={e => {
              setNow(e.target.value);
              resetDecision();
            }}
          />
        </label>

        <label>
          Start
          <input
            type="time"
            value={start}
            disabled={loading}
            onChange={e => {
              setStart(e.target.value);
              resetDecision();
            }}
          />
        </label>

        <label>
          End
          <input
            type="time"
            value={end}
            disabled={endOfDay || loading}
            onChange={e => {
              setEnd(e.target.value);
              resetDecision();
            }}
          />
        </label>

        <label className="inline">
          <input
            type="checkbox"
            checked={endOfDay}
            disabled={loading}
            onChange={e => {
              setEndOfDay(e.target.checked);
              resetDecision();
            }}
          />
          Ends at 24:00
        </label>

        <label className="inline">
          <input
            type="checkbox"
            checked={blocked}
            disabled={loading}
            onChange={e => {
              setBlocked(e.target.checked);
              resetDecision();
            }}
          />
          Room blocked
        </label>
      </div>

      <button onClick={check} disabled={loading}>
        Check availability
      </button>

      {error && <p className="error">{error}</p>}

      {result !== null && (
        <>
          <p
            className={`result ${
              result ? 'available' : 'unavailable'
            }`}
          >
            {result ? 'Available' : 'Unavailable'}
          </p>

          <section className="explanation-panel">
            <label className="inline">
              <input
                type="checkbox"
                checked={simulateFailure}
                disabled={loading}
                onChange={e => {
                  setSimulateFailure(e.target.checked);
                  setExplanation('');
                }}
              />
              Simulate API failure
            </label>

            <button onClick={explain} disabled={loading}>
              {loading ? 'Generating...' : 'Explain availability'}
            </button>

            {explanation && (
              <div aria-live="polite">
                <h3>
                  {simulateFailure
                    ? 'Fallback explanation'
                    : 'Generated explanation'}
                </h3>
                <p>{explanation}</p>
                <small>
                  This explanation does not change the
                  confirmed availability status.
                </small>
              </div>
            )}
          </section>
        </>
      )}

      <h2>Existing bookings</h2>

      <ul>
        {room.bookings.length
          ? room.bookings.map((b, i) => (
              <li key={i}>
                {fmt(b.start)} - {fmt(b.end)}
              </li>
            ))
          : <li>none</li>}
      </ul>
    </main>
  );
}
