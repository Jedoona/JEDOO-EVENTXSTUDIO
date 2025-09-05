import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth';
import logo from '../assets/logo.png'; // make sure this file exists

export default function Nav() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="nav" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      {/* Brand with logo */}
      <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
          <img src={logo} alt="Jedoo EventXStudio" style={{ height: 40 }} />
          <span style={{ fontWeight: 'bold', marginLeft: 6 }}>
            Jedoo <span style={{ color: 'var(--primary)' }}>EventXStudio</span>
          </span>
        </Link>
      </div>

      {/* Navigation links */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Link to="/browse">Browse</Link>
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}

        {user ? (
          <>
            <Link to="/tickets">My Tickets</Link>
            <span className="badge" style={{ background: '#eee', padding: '4px 8px', borderRadius: 4 }}>
              Logged in as: <strong>{user.name}</strong> ({user.role})
            </span>
            <button
              className="btn secondary"
              onClick={() => {
                logout();
                nav('/login');
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">
              <button className="btn">Sign up</button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}