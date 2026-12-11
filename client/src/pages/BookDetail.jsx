import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { items, addBook, removeBook } = useReadingList();

  useEffect(() => {
    async function fetchBook() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}/books/${id}`);
        if (!res.ok) {
          throw new Error(res.status === 404 ? 'Book not found.' : `Error (${res.status})`);
        }
        const data = await res.json();
        setBook(data);
      } catch (err) {
        setError(err.message || 'Failed to load book details.');
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="detail-container">
        <div className="skeleton-detail shimmer" />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="state-box error-box" role="alert">
        <h2>{error || 'Book unavailable'}</h2>
        <Link to="/" className="back-btn">← Back to Catalog</Link>
      </div>
    );
  }

  const isAvailable = typeof book.available === 'number' ? book.available > 0 : true;
  const isSaved = items.some((item) => item.id === book.id);

  return (
    <div className="detail-container">
      <Link to="/" className="back-btn">← Back to Catalog</Link>

      <div className="detail-card">
        <div className="detail-cover-art">
          <span>{book.title?.charAt(0)?.toUpperCase() || 'B'}</span>
        </div>

        <div className="detail-content">
          {book.genre?.name && <span className="genre-badge">{book.genre.name}</span>}
          <h1 className="detail-title">{book.title}</h1>
          <h2 className="detail-author">by {book.author}</h2>

          <button
            type="button"
            onClick={() => (isSaved ? removeBook(book.id) : addBook(book))}
            style={{ marginBottom: '1rem' }}
          >
            {isSaved ? 'Remove from Reading List' : 'Add to Reading List'}
          </button>

          <div className="meta-grid">
            <div className="meta-item">
              <span className="meta-label">ISBN</span>
              <span className="meta-value">{book.isbn || 'N/A'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Total Copies</span>
              <span className="meta-value">{book.totalCopies ?? 1}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Available Copies</span>
              <span className={`meta-value ${isAvailable ? 'in-stock' : 'out-stock'}`}>
                {book.available ?? 0}
              </span>
            </div>
            {book.createdAt && (
              <div className="meta-item">
                <span className="meta-label">Cataloged On</span>
                <span className="meta-value">
                  {new Date(book.createdAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

