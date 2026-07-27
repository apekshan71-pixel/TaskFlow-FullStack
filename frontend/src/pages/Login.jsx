import { useState } from 'react';

const API_BASE_URL = 'https://taskflow-backend-zt4k.onrender.com';

function Login({ onLoginSuccess, switchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('userEmail', email);

      onLoginSuccess(data.access_token);

    } catch (error) {
      console.error(error);
      setError('Unable to connect to the backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">

        <div className="auth-illustration">
          <div className="brand-badge">TaskFlow</div>

          <h1>Organize your work. Achieve more.</h1>

          <p>
            Manage your tasks, track your progress, and stay productive.
          </p>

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
              <label>Email</label>

              <div className="input-wrap">
                <span>✉️</span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="input-wrap">
                <span>🔒</span>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <p className="message error">
                {error}
              </p>
            )}

            <button
              className="primary-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Login'}
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?{' '}

            <button
              className="text-link"
              type="button"
              onClick={switchToRegister}
            >
              Create one
            </button>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;