import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../../services/api';

interface PrivateRouteProps {
  children: React.ReactNode;
}

export function PrivateRoute({ children }: PrivateRouteProps) {
  return isAuthenticated() ? <>{children}</> : <Navigate to="/" replace />;
}
