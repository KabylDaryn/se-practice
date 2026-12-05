import { useState, type FormEvent } from 'react';
import { BOOKINGS, checkAvailability, formatTime, type AvailabilityResult } from './availability';

export default function App() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [now, setNow] = useState('09:00');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(checkAvailability({ start, durationMinutes, now, roomBlocked, bookings: BOOKINGS }));
  }

  return (
    <main className="page">
      <header>
        <p className="eyebrow">SMART CAMPUS / AVAILABILITY</p>
        <h1>Room A-101</h1>
        <p className="muted">Check a time slot using fictional booking data. No reservation is created.</p>
      </header>
      <form onSubmit={check} noValidate>
        <div className="row">
          <label htmlFor="start">Start (HH:MM)
            <input id="start" name="start" type="text" placeholder="11:30" value={start}
              onChange={e => { setStart(e.target.value); setResult(null); }} />
          </label>
          <label htmlFor="durationMinutes">Duration (minutes)
            <input id="durationMinutes" name="durationMinutes" type="text" inputMode="numeric" value={durationMinutes}
              onChange={e => { setDurationMinutes(e.target.value); setResult(null); }} />
          </label>
          <label htmlFor="now">Current time (HH:MM)
            <input id="now" name="now" type="text" placeholder="09:00" value={now}
              onChange={e => { setNow(e.target.value); setResult(null); }} />
          </label>
        </div>
        <label className="inline" htmlFor="roomBlocked">
          <input id="roomBlocked" name="roomBlocked" type="checkbox" checked={roomBlocked}
            onChange={e => { setRoomBlocked(e.target.checked); setResult(null); }} /> Room blocked
        </label>
        <button type="submit">Check availability</button>
      </form>
      <section className="decision" aria-live="polite" aria-atomic="true">
        <h2>Decision</h2>
        {result ? <>
          <p className={`result ${result.isAvailable ? 'available' : 'unavailable'}`}>
            {result.isAvailable ? 'Available' : 'Unavailable'}
          </p>
          <dl>
            <dt>isAvailable</dt><dd>{String(result.isAvailable)}</dd>
            <dt>reasonCode</dt><dd><code>{result.reasonCode}</code></dd>
            <dt>message</dt><dd>{result.message}</dd>
          </dl>
        </> : <p className="muted">Enter a time and duration, then check availability.</p>}
      </section>
      <section className="bookings">
        <h2>Existing bookings</h2>
        <ul>{BOOKINGS.map((b, i) => <li key={b.start}><strong>B{i + 1}</strong> <span>{formatTime(b.start)} – {formatTime(b.end)}</span></li>)}</ul>
        <p className="muted">Read-only sample bookings</p>
      </section>
    </main>
  );
}
