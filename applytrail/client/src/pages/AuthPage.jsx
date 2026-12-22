import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { STAGES } from '../utils/constants.js';

const EMPTY = { name: '', email: '', password: '' };

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isRegister = mode === 'register';

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await (isRegister ? register(form) : login({ email: form.email, password: form.password }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const switchMode = () => {
    setMode(isRegister ? 'login' : 'register');
    setError('');
  };

  return (
    <main className="auth">
      <section className="auth-pitch" aria-hidden="false">
        <p className="brand">ApplyTrail</p>
        <h1>Know where every application stands.</h1>
        <p className="lede">Track roles from wishlist to offer, and never miss a follow-up.</p>
        <ol className="mini-route" aria-hidden="true">
          {STAGES.map((s) => (
            <li key={s.key} className={`stop stop-${s.key}`}>
              <span className="dot" />
              {s.label}
            </li>
          ))}
        </ol>
      </section>

      <section className="auth-card">
        <h2>{isRegister ? 'Create your account' : 'Welcome back'}</h2>
        <form onSubmit={submit} noValidate>
          {isRegister && (
            <label>
              Name
              <input value={form.name} onChange={set('name')} autoComplete="name" required />
            </label>
          )}
          <label>
            Email
            <input type="email" value={form.email} onChange={set('email')} autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={set('password')}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              minLength={8}
              required
            />
            {isRegister && <small>At least 8 characters</small>}
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn primary" disabled={busy}>
            {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p className="switch">
          {isRegister ? 'Already have an account?' : 'New here?'}{' '}
          <button type="button" className="link" onClick={switchMode}>
            {isRegister ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </section>
    </main>
  );
}
