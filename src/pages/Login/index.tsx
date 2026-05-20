import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register, setAuth } from '../../services/api';
import { LoginBanner, AuthForm } from '../../components/login';
import { type AuthMode, type AuthFormData } from '../../types';
import './Login.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async ({ email, password, username }: AuthFormData) => {
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await login(email, password);
        setAuth(res.token, res.username);
      } else {
        if (!username.trim()) {
          setError('Username is required');
          return;
        }
        const res = await register(username, email, password);
        setAuth(res.token, res.username);
      }
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className='absolute w-screen'>
        <LoginBanner />
      </div>
      <main className="login-content z-10 ">
        <AuthForm
          mode={mode}
          error={error}
          loading={loading}
          onSubmit={handleSubmit}
          onSwitchMode={setMode}
        />
      </main>
      <footer className="dashboard-footer flex">
          <img className='object-cover w-screen' src="/Footer.svg"  alt="" srcSet="" />
      </footer>
    </div>
  );
}
