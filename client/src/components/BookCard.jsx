import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const { id, title, author, isbn, available, totalCopies, genre } = book;
  const isAvailable = typeof available === 'number' ? available > 0 : true;

  return (
    <article className="book-card">
      <Link to={`/books/${id}`} className="book-card-link">
        <div className="book-spine-art">
          <span className="book-monogram">{title?.charAt(0)?.toUpperCase() || 'B'}</span>
          {genre?.name && <span className="cover-genre-tag">{genre.name}</span>}
        </div>

        <div className="book-info">
          <h3 className="book-title">{title}</h3>
          <p className="book-author">by {author}</p>
          {isbn && <p className="book-isbn">ISBN: {isbn}</p>}

          <div className="book-footer">
            <span className={`status-pill ${isAvailable ? 'in-stock' : 'out-stock'}`}>
              {typeof available === 'number'
                ? isAvailable
                  ? `${available} of ${totalCopies ?? available} available`
                  : 'Checked out'
                : 'View Details'}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
