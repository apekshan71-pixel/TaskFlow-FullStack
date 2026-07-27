import { useState } from 'react';

const API_BASE_URL = 'https://taskflow-backend-zt4k.onrender.com';

function Register({ onRegisterSuccess, switchToLogin }) {

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');
    setLoading(true);

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            username,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Registration failed');
        return;
      }

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('username', username);
      localStorage.setItem('userEmail', email);

      onRegisterSuccess(data.access_token);

    } catch (error) {

      console.error(error);

      setError(
        'Unable to connect to the backend.'
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="auth-page">

      <div className="auth-panel">

        <div className="auth-illustration">

          <div className="brand-badge">
            TaskFlow
          </div>

          <h1>
            Create your TaskFlow account
          </h1>

          <p>
            Start planning your work and stay organized.
          </p>

          <div className="illustration-card">
            <div className="mini-pill">Organize</div>
            <div className="mini-pill">Track</div>
            <div className="mini-pill">Grow</div>
          </div>

        </div>

        <div className="auth-card">

          <div className="auth-card-header">

            <div className="brand-title">
              TaskFlow
            </div>

            <h2>
              Create account
            </h2>

            <p>
              Join TaskFlow and get started
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>Username</label>

              <div className="input-wrap">

                <span>👤</span>

                <input
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  required
                />

              </div>

            </div>

            <div className="form-group">

              <label>Email</label>

              <div className="input-wrap">

                <span>✉️</span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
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
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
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
              {loading
                ? 'Creating account...'
                : 'Register'}
            </button>

          </form>

          <p className="auth-switch">

            Already have an account?{' '}

            <button
              className="text-link"
              type="button"
              onClick={switchToLogin}
            >
              Sign in
            </button>

          </p>

        </div>

      </div>

    </div>

  );
}

export default Register;