import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';

export default function App() {
  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="nav-inner">
          <Link to="/" className="brand-logo">
            📚 Library Catalog
          </Link>
        </div>
      </header>

      <main className="main-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </main>
    </div>
  );
}
