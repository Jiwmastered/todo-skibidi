import { useNavigate } from 'react-router-dom';
import { getUsername, clearAuth } from '../services/api';

export function useAuth() {
  const navigate = useNavigate();
  const username = getUsername() || 'USER';

  const handleLogout = () => {
    clearAuth();
    navigate('/', { replace: true });
  };

  return { username, handleLogout };
}
