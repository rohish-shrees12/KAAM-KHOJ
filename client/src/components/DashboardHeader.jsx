import { useNavigate } from 'react-router-dom';
import { clearUser } from '../utils/session';

export default function DashboardHeader({ user, roleLabel }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearUser();
    navigate('/register');
  };

  return (
    <header className="dash-header">
      <div>
        <h1 className="dash-title">{user.fullName}</h1>
        <p className="dash-role">{roleLabel}</p>
      </div>
      <button type="button" className="dash-button dash-button-light" onClick={handleLogout}>
        Log out
      </button>
    </header>
  );
}