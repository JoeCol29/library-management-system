
import { useState, useEffect } from 'react';

export default function SearchBar({ onSearch, initialValue = '' }) {
  const [query, setQuery] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className="search-wrapper">
      <input
        type="search"
        className="search-input"
        placeholder="Search by book title or author..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search by title or author"
      />
      {query && (
        <button
          type="button"
          className="clear-btn"
          onClick={() => setQuery('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
