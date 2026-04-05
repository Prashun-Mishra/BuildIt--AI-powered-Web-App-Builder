import { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import '../styles/navbar.css';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/dashboard" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <span className="navbar-brand-mark">&lt;/&gt;</span> BuildIt
        </Link>
        {/* Desktop links */}
        <div className="navbar-links">
          <Link to="/dashboard" className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}>
            Dashboard
          </Link>
          <Link to="/community" className={`navbar-link ${isActive('/community') ? 'active' : ''}`}>
            Community
          </Link>
        </div>
      </div>

      {/* Desktop right */}
      <div className="navbar-right">
        <div className="navbar-user">
          <div className="navbar-user-badge">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
          <span className="navbar-username">{user?.name || 'User'}</span>
        </div>
        <button className="navbar-logout" onClick={handleLogout}>Log out</button>
      </div>

      {/* Mobile hamburger */}
      <button
        className={`navbar-hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="navbar-drawer" onClick={() => setMenuOpen(false)}>
          <div className="navbar-drawer-inner" onClick={(e) => e.stopPropagation()}>
            <div className="navbar-drawer-user">
              <div className="navbar-user-badge large">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
              <span className="navbar-username">{user?.name || 'User'}</span>
            </div>
            <Link to="/dashboard" className={`navbar-drawer-link ${isActive('/dashboard') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>
            <Link to="/community" className={`navbar-drawer-link ${isActive('/community') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
              Community
            </Link>
            <button className="navbar-logout drawer-logout" onClick={() => { setMenuOpen(false); handleLogout(); }}>
              Log out
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;