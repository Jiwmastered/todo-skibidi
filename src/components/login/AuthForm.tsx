import { useState } from 'react';
import { type AuthMode, type AuthFormData } from '../../types';
import EyeSvg from '../../assets/icons/Eye.svg';
import EyeOffSvg from '../../assets/icons/Eye off.svg';
import ArrowRightSvg from '../../assets/icons/Arrow right-circle.svg';

interface AuthFormProps {
  mode: AuthMode;
  error: string;
  loading: boolean;
  onSubmit: (data: AuthFormData) => Promise<void>;
  onSwitchMode: (mode: AuthMode) => void;
}

export function AuthForm({ mode, error, loading, onSubmit, onSwitchMode }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ email, password, username });
  };

  const switchMode = (newMode: AuthMode) => {
    onSwitchMode(newMode);
    setEmail('');
    setPassword('');
    setUsername('');
  };

  return (
    <div className="login-card">
      {/* Tab switcher */}
      {/* <div className="tab-group">
        <button
          id="tab-login"
          className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
          onClick={() => switchMode('login')}
        >
          LOGIN
        </button>
        <button
          id="tab-register"
          className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
          onClick={() => switchMode('register')}
        >
          REGISTER
        </button>
      </div> */}

      {/* Header */}
      <div className="login-card-header">
        <h1 className="login-card-title text-center leading-none">
          {mode === 'login' ? 'WELCOME BACK' : 'GET STARTED'}
        </h1>
        <h3 className='login-card-title text-center leading-none text-2xl' style={{fontSize:"1.5rem"}}>
          {mode === 'login' ? 'START NOW!' : 'RIGHT AWAY!'}
        </h3>
          
      </div>

      {/* Error */}
      {error && <p className="login-error">{error}</p>}

      {/* Form */}
      <form className="login-form my-6" onSubmit={handleSubmit} noValidate>
        {mode === 'register' && (
          <div className="login-field-inline">
            <input
              id="username"
              type="text"
              placeholder="your_username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              autoComplete="username"
            />
            <span className="form-field-badge">Username</span>
          </div>
        )}

        <div className="login-field-inline">
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <span className="form-field-badge">EMAIL</span>
        </div>

        <div className="login-field-inline">
          <input
            id="password"
            type={showPass ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />
          <button
            type="button"
            className="password-toggle-inline"
            onClick={() => setShowPass(v => !v)}
            aria-label={showPass ? 'Hide password' : 'Show password'}
          >
            <img src={showPass ? EyeSvg : EyeOffSvg} alt="" width={16} height={16} />
          </button>
          <span className="form-field-badge">PASSWORD</span>
        </div>

        <button
          id="btn-submit"
          type="submit"
          className="login-submit"
          disabled={loading}
        >
          {loading ? 'Please wait...' : mode === 'login' ? 'LOGIN' : 'CREATE ACCOUNT'}
          {!loading && <img src={ArrowRightSvg} alt="" width={14} height={14} />}
        </button>
      </form>

      <p className="login-footer">
        {mode === 'login' ? (
          <>Don't have an account? <a href="#" onClick={e => { e.preventDefault(); switchMode('register'); }}>Register</a></>
        ) : (
          <>Already have an account? <a href="#" onClick={e => { e.preventDefault(); switchMode('login'); }}>Login</a></>
        )}
      </p>
    </div>
  );
}
