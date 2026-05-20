import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../../services/api';

interface PublicRouteProps {
  children: React.ReactNode;
}

export function PublicRoute({ children }: PublicRouteProps) {
  return isAuthenticated() ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}
