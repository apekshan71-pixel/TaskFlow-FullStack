function Navbar({ onLogout, isLoggedIn, onNavigate, currentView }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-mark">✓</span>
        <span>TaskFlow</span>
      </div>
      <div className="navbar-actions">
        {isLoggedIn ? (
          <button className="ghost-btn" onClick={onLogout}>Logout</button>
        ) : (
          <>
            <button
              className={`ghost-btn ${currentView === 'login' ? 'active' : ''}`}
              onClick={() => onNavigate('login')}
            >
              Login
            </button>
            <button
              className={`ghost-btn ${currentView === 'register' ? 'active' : ''}`}
              onClick={() => onNavigate('register')}
            >
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
