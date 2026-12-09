import { Navigate } from 'react-router-dom';
import { getUser } from '../utils/session';

export default function RequireRole({ role, children }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/register" replace />;
  }

  if (user.role !== role) {
    const home = user.role === 'provider' ? '/provider-dashboard' : '/customer-dashboard';
    return <Navigate to={home} replace />;
  }

  return children;
}