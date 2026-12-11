import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    async function loadSpaces() {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_URL}/spaces`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        if (!res.ok) {
          setStatus(`Could not load spaces (HTTP ${res.status})`);
          return;
        }

        const data = await res.json();
        const list = Array.isArray(data) ? data : data.data || [];
        setSpaces(list);

        if (list.length > 0) {
          setSpaceId(String(list[0].id));
        } else {
          setStatus('No study spaces found in the database yet.');
        }
      } catch {
        setStatus('Could not reach the API server.');
      }
    }
    loadSpaces();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('');

    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        spaceId: Number(spaceId),
        date,
        startTime,
        endTime,
      }),
    });

    if (res.status === 409) {
      setStatus('This time slot is already booked.');
      return;
    }
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      setStatus(errData.message || `Booking failed (HTTP ${res.status}).`);
      return;
    }

    setStatus('Space booked successfully.');
  }

  return (
    <section>
      <h2>Book a Study Space</h2>
      <form onSubmit={handleSubmit}>
        {status && <p role="alert">{status}</p>}

        <label>
          Space
          <select value={spaceId} onChange={(e) => setSpaceId(e.target.value)} required>
            {spaces.length === 0 && <option value="">No spaces available</option>}
            {spaces.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>

        <label>
          Start Time
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </label>

        <label>
          End Time
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </label>

        <button type="submit">Confirm Booking</button>
      </form>
    </section>
  );
}

