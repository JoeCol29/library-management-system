import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reviewSummary, setReviewSummary] = useState({ averageRating: 0, totalReviews: 0, reviews: [] });
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewStatus, setReviewStatus] = useState('');
  const { items, addBook, removeBook } = useReadingList();

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/books/${id}/reviews`);
      if (res.ok) {
        setReviewSummary(await res.json());
      }
    } catch {
      // Ignore if reviews fail to load
    }
  }, [id]);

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
    fetchReviews();
  }, [id, fetchReviews]);

  async function handleReviewSubmit(e) {
    e.preventDefault();
    setReviewStatus('');
    const token = localStorage.getItem('token');
    if (!token) {
      setReviewStatus('Please log in to submit a review.');
      return;
    }

    const res = await fetch(`${API_URL}/books/${id}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ rating: Number(rating), comment }),
    });

    if (!res.ok) {
      setReviewStatus('Could not save review.');
      return;
    }

    setComment('');
    setReviewStatus('Review published!');
    fetchReviews();
  }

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

          <p style={{ margin: '0.5rem 0', fontWeight: 600 }}>
            ★ {reviewSummary.averageRating || 'No ratings yet'}{' '}
            {reviewSummary.totalReviews > 0 && `(${reviewSummary.totalReviews} reviews)`}
          </p>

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
          </div>
        </div>
      </div>

      <section style={{ marginTop: '2rem' }}>
        <h3>Reader Reviews & Ratings</h3>

        <form onSubmit={handleReviewSubmit} style={{ display: 'grid', gap: '0.75rem', maxWidth: '500px', marginBottom: '1.5rem' }}>
          {reviewStatus && <p role="alert">{reviewStatus}</p>}
          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                style={{
                  fontSize: '1.25rem',
                  marginRight: '0.25rem',
                  color: star <= rating ? '#f59e0b' : '#9ca3af',
                }}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            rows="3"
            placeholder="Share your thoughts on this book..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
          <button type="submit">Submit Review</button>
        </form>

        {reviewSummary.reviews.length === 0 ? (
          <p>No reviews yet. Be the first to rate this book!</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
            {reviewSummary.reviews.map((rev) => (
              <li key={rev.id} style={{ padding: '0.75rem 1rem', border: '1px solid #ddd', borderRadius: '6px' }}>
                <strong>{'★'.repeat(rev.rating)}</strong> — {rev.user?.name || rev.user?.email}
                <p style={{ margin: '0.35rem 0 0' }}>{rev.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
