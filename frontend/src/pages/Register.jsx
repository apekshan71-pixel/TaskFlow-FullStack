import { useState } from 'react';

function Register({ onRegisterSuccess, switchToLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    if (!username.trim() || !email.trim() || password.length < 4) {
      setError('Please complete the form with a valid username, email, and password.');
      return;
    }

    setLoading(true);

    const response = await fetch('https://taskflow-fullstack-0ff6.onrender.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      setError(data.error || 'Registration failed');
      setLoading(false);
      return;
    }

    localStorage.setItem('token', data.access_token);
    localStorage.setItem('username', username.trim());
    localStorage.setItem('userEmail', email);
    onRegisterSuccess(data.access_token);
    setMessage('Registration successful.');
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <div className="auth-illustration">
          <div className="brand-badge">TaskFlow</div>
          <h1>Create your TaskFlow account</h1>
          <p>Start planning your week, tracking your work, and staying ahead with clarity.</p>
          <div className="illustration-card">
            <div className="mini-pill">Organize</div>
            <div className="mini-pill">Track</div>
            <div className="mini-pill">Grow</div>
          </div>
        </div>
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="brand-title">TaskFlow</div>
            <h2>Create account</h2>
            <p>Join the workspace and get started</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="register-username">Username</label>
              <div className="input-wrap">
                <span className="field-icon">👤</span>
                <input id="register-username" value={username} onChange={(event) => setUsername(event.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="register-email">Email</label>
              <div className="input-wrap">
                <span className="field-icon">✉</span>
                <input id="register-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <div className="input-wrap">
                <span className="field-icon">🔒</span>
                <input id="register-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </div>
            </div>
            {error && <p className="message error">{error}</p>}
            {message && <p className="message success">{message}</p>}
            <button className="primary-btn" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>
          <p className="auth-switch">
            Already have an account?{' '}
            <button className="text-link" type="button" onClick={switchToLogin}>Sign in</button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
