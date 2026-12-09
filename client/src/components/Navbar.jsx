import { Link } from 'react-router-dom';
import '../style/Navbar.css';

export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main">
      <Link to="/" className="nav-brand">Kaam Khoj</Link>
    </nav>
  );
}