import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  const [view, setView] = useState('login');
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    if (token) {
      setView('dashboard');
    } else {
      setView('login');
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userEmail');
    setToken('');
    setView('login');
  };

  return (
    <div className="app-shell">
      <Navbar
        onLogout={handleLogout}
        isLoggedIn={Boolean(token)}
        onNavigate={setView}
        currentView={view}
      />
      {view === 'login' && <Login onLoginSuccess={setToken} switchToRegister={() => setView('register')} />}
      {view === 'register' && <Register onRegisterSuccess={setToken} switchToLogin={() => setView('login')} />}
      {view === 'dashboard' && <Dashboard token={token} onLogout={handleLogout} />}
    </div>
  );
}

export default App;
