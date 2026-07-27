import { useEffect, useState } from 'react';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const API_BASE_URL = 'https://taskflow-backend-zt4k.onrender.com';

function Dashboard({ token, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const displayName = localStorage.getItem('username') || localStorage.getItem('userEmail') || 'User';
  const firstLetter = displayName.charAt(0).toUpperCase();

  const pendingCount = tasks.filter((task) => task.status === 'Pending').length;
  const inProgressCount = tasks.filter((task) => task.status === 'In Progress').length;
  const completedCount = tasks.filter((task) => task.status === 'Completed').length;

  const fetchTasks = async () => {
    if (!token) {
      onLogout();
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/tasks`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Unable to load tasks. Please make sure the backend is running.');
      }

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Unable to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = activeFilter === 'all'
      || (activeFilter === 'pending' && task.status === 'Pending')
      || (activeFilter === 'progress' && task.status === 'In Progress')
      || (activeFilter === 'completed' && task.status === 'Completed');

    const searchValue = searchTerm.toLowerCase();
    const matchesSearch = !searchValue
      || task.title.toLowerCase().includes(searchValue)
      || (task.description || '').toLowerCase().includes(searchValue);

    return matchesFilter && matchesSearch;
  });

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="dashboard-shell">
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="brand-block">
          <div className="brand-mark-large">✓</div>
          <div>
            <h3>TaskFlow</h3>
            <p>Productivity workspace</p>
          </div>
        </div>
        <nav className="sidebar-nav">
          <button className={`nav-item ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => { setActiveFilter('all'); setMobileMenuOpen(false); }}>
            <span>📊</span> Dashboard
          </button>
          <button className={`nav-item ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => { setActiveFilter('all'); setMobileMenuOpen(false); }}>
            <span>🗂️</span> My Tasks
          </button>
          <button className={`nav-item ${activeFilter === 'completed' ? 'active' : ''}`} onClick={() => { setActiveFilter('completed'); setMobileMenuOpen(false); }}>
            <span>✅</span> Completed
          </button>
          <button className={`nav-item ${activeFilter === 'pending' ? 'active' : ''}`} onClick={() => { setActiveFilter('pending'); setMobileMenuOpen(false); }}>
            <span>⏳</span> Pending
          </button>
        </nav>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>☰</button>
            <h1>{greeting()}, {displayName}!</h1>
            <p>Here&apos;s what&apos;s happening with your tasks today.</p>
          </div>
          <div className="avatar">{firstLetter}</div>
        </header>

        <section className="summary-grid">
          <div className="summary-card">
            <span>📋 Total Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="summary-card">
            <span>⏳ Pending</span>
            <strong>{pendingCount}</strong>
          </div>
          <div className="summary-card">
            <span>🔄 In Progress</span>
            <strong>{inProgressCount}</strong>
          </div>
          <div className="summary-card">
            <span>✅ Completed</span>
            <strong>{completedCount}</strong>
          </div>
        </section>

        <section className="content-grid">
          <div className="task-panel">
            <div className="section-heading">
              <h2>Add New Task</h2>
              <p>Keep the momentum going.</p>
            </div>
            <TaskForm onTaskCreated={fetchTasks} />
          </div>

          <div className="task-panel">
            <div className="section-heading">
              <h2>My Tasks</h2>
              <p>Stay on top of your day.</p>
            </div>
            <div className="toolbar">
              <div className="search-box">
                <span>🔎</span>
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search tasks"
                />
              </div>
              <div className="filter-row">
                <button className={activeFilter === 'all' ? 'filter-pill active' : 'filter-pill'} onClick={() => setActiveFilter('all')}>All</button>
                <button className={activeFilter === 'pending' ? 'filter-pill active' : 'filter-pill'} onClick={() => setActiveFilter('pending')}>Pending</button>
                <button className={activeFilter === 'progress' ? 'filter-pill active' : 'filter-pill'} onClick={() => setActiveFilter('progress')}>In Progress</button>
                <button className={activeFilter === 'completed' ? 'filter-pill active' : 'filter-pill'} onClick={() => setActiveFilter('completed')}>Completed</button>
              </div>
            </div>
            {error && <p className="message error">{error}</p>}
            {loading ? (
              <div className="loading-state">
                <div className="spinner" />
                <p>Loading your tasks...</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>Your task list is empty</h3>
                <p>Create your first task and start organizing your work.</p>
              </div>
            ) : (
              <div className="task-grid">
                {filteredTasks.map((task) => (
                  <TaskCard key={task.id} task={task} onRefresh={fetchTasks} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
