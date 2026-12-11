import { useCallback, useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AdminPage() {
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  const loadAdminData = useCallback(async () => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const [reqRes, bookRes] = await Promise.all([
        fetch(`${API_URL}/borrow-requests`, { headers }),
        fetch(`${API_URL}/bookings/admin`, { headers }),
      ]);

      if (reqRes.status === 403 || bookRes.status === 403) {
        setError('Access denied: LIBRARIAN role required.');
        return;
      }

      if (reqRes.ok) setRequests(await reqRes.json());
      if (bookRes.ok) setBookings(await bookRes.json());
    } catch {
      setError('Could not reach admin endpoints.');
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  async function handleStatusChange(id, status) {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/borrow-requests/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      loadAdminData();
    }
  }

  return (
    <section>
      <h2>Librarian Admin Dashboard</h2>
      {error && <p role="alert">{error}</p>}

      <h3>Borrow Requests ({requests.length})</h3>
      {requests.length === 0 ? (
        <p>No borrow requests yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
          {requests.map((r) => (
            <li
              key={r.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem 1rem',
                border: '1px solid #ddd',
                borderRadius: '6px',
              }}
            >
              <div>
                <strong>{r.book?.title}</strong> — {r.user?.email} | Status: <strong>{r.status}</strong>
                {r.fineAmount > 0 && <span> | Fine: ${r.fineAmount.toFixed(2)}</span>}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {r.status === 'PENDING' && (
                  <>
                    <button type="button" onClick={() => handleStatusChange(r.id, 'APPROVED')}>
                      Approve
                    </button>
                    <button type="button" onClick={() => handleStatusChange(r.id, 'REJECTED')}>
                      Reject
                    </button>
                  </>
                )}
                {r.status === 'APPROVED' && (
                  <button type="button" onClick={() => handleStatusChange(r.id, 'RETURNED')}>
                    Mark Returned
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <hr style={{ margin: '2rem 0' }} />

      <h3>All Space Bookings ({bookings.length})</h3>
      {bookings.length === 0 ? (
        <p>No space bookings found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
          {bookings.map((b) => (
            <li
              key={b.id}
              style={{
                padding: '0.75rem 1rem',
                border: '1px solid #ddd',
                borderRadius: '6px',
              }}
            >
              <strong>{b.space?.name}</strong> — {b.date} ({b.startTime}–{b.endTime}) | {b.user?.email} [{b.status}]
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
