import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { items, removeBook, clearList } = useReadingList();

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>My Reading List ({items.length})</h2>
        {items.length > 0 && (
          <button type="button" onClick={clearList}>
            Clear List
          </button>
        )}
      </div>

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
