import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ReadingListPage() {
  const { items, removeBook, clearList } = useReadingList();
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  async function handleBorrowRequest() {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    setStatus('');
    const res = await fetch(`${API_URL}/borrow-requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ bookIds: items.map((b) => b.id) }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setStatus(err.message || 'Could not submit borrow request.');
      return;
    }

    clearList();
    setStatus('Borrow request submitted! A librarian will review your items.');
  }

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>My Reading List ({items.length})</h2>
        {items.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="button" onClick={handleBorrowRequest}>
              Request to Borrow ({items.length})
            </button>
            <button type="button" onClick={clearList}>
              Clear List
            </button>
          </div>
        )}
      </div>

      {status && <p role="alert">{status}</p>}

      {items.length === 0 ? (
        <p>
          Your reading list is empty. <Link to="/">Browse the catalog</Link> to add books.
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
          {items.map((book) => (
            <li
              key={book.id}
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
                <Link to={`/books/${book.id}`}>
                  <strong>{book.title}</strong>
                </Link>
                {book.author && <span> — {book.author}</span>}
              </div>
              <button type="button" onClick={() => removeBook(book.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
