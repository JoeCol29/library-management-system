import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function Navbar() {
  const { count } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <header className="top-nav">
      <div className="nav-inner">
        <Link to="/" className="brand-logo">
          📚 Library Catalog
        </Link>

        <nav className="nav-links" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/">Catalog</Link>
          <Link to="/bookings">Book Space</Link>
          <Link to="/reading-list">Reading List ({count})</Link>
          <Link to="/admin">Admin</Link>
          {token ? (
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
