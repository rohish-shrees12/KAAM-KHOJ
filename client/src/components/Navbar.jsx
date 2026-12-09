import { Link, NavLink, useLocation } from 'react-router-dom';
import { getUser } from '../utils/session';
import '../style/Navbar.css';

export default function Navbar() {
  useLocation();
  const user = getUser();

  const dashboardPath = user?.role === 'provider' ? '/provider-dashboard' : '/customer-dashboard';

  return (
    <nav className="nav" aria-label="Main">
      <Link to="/" className="nav-brand">Kaam Khoj</Link>

      <div className="nav-links">
        {user ? (
          <NavLink to={dashboardPath} className="nav-link">Dashboard</NavLink>
        ) : (
          <NavLink to="/register" className="nav-link">Create account</NavLink>
        )}
      </div>
    </nav>
  );
}