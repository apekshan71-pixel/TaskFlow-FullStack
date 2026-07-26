import { useState } from 'react';

function Login({ onLoginSuccess, switchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const response = await fetch('https://taskflow-fullstack-0ff6.onrender.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      setError(data.error || 'Login failed');
      setLoading(false);
      return;
    }

    const displayName = email.split('@')[0] || 'User';
    localStorage.setItem('token', data.access_token);
    localStorage.setItem('username', displayName);
    localStorage.setItem('userEmail', email);
    setLoading(false);
    onLoginSuccess(data.access_token);
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <div className="auth-illustration">
          <div className="brand-badge">TaskFlow</div>
          <h1>Organize your work. Achieve more.</h1>
          <p>Manage your tasks, track your progress, and stay productive with TaskFlow.</p>
          <div className="illustration-card">
            <div className="mini-pill">Focus</div>
            <div className="mini-pill">Plan</div>
            <div className="mini-pill">Deliver</div>
          </div>
        </div>
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="brand-title">TaskFlow</div>
            <h2>Welcome back</h2>
            <p>Sign in to continue to your tasks</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <div className="input-wrap">
                <span className="field-icon">✉</span>
                <input id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="input-wrap">
                <span className="field-icon">🔒</span>
                <input id="login-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </div>
            </div>
            {error && <p className="message error">{error}</p>}
            <button className="primary-btn" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
          <p className="auth-switch">
            Don&apos;t have an account?{' '}
            <button className="text-link" type="button" onClick={switchToRegister}>Create one</button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
