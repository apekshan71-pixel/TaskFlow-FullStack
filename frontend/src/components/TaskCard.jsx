import { useState } from 'react';

function TaskCard({ task, onRefresh }) {
  const token = localStorage.getItem('token');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleStatusChange = async (event) => {
    setBusy(true);
    setFeedback('');
    const response = await fetch(`https://taskflow-fullstack-0ff6.onrender.com/${task.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: task.title,
        description: task.description,
        status: event.target.value,
      }),
    });

    if (response.ok) {
      setFeedback('Status updated.');
      onRefresh();
    }
    setBusy(false);
  };

  const handleDelete = async () => {
    setBusy(true);
    setFeedback('');
    const response = await fetch(`https://taskflow-fullstack-0ff6.onrender.com/${task.id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      setFeedback('Task removed.');
      onRefresh();
    }
    setBusy(false);
  };

  const statusClass = task.status === 'Completed'
    ? 'task-card completed'
    : task.status === 'In Progress'
      ? 'task-card in-progress'
      : 'task-card pending';

  return (
    <div className={statusClass}>
      <div className="task-card-top">
        <span className="status-pill">{task.status}</span>
        {task.created_at && <span className="task-date">{new Date(task.created_at).toLocaleDateString()}</span>}
      </div>
      <h3>{task.title}</h3>
      <p>{task.description || 'No description provided.'}</p>
      <div className="task-actions">
        <select value={task.status} onChange={handleStatusChange} disabled={busy}>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button className="danger-btn" type="button" onClick={handleDelete} disabled={busy}>
          {busy ? 'Working...' : 'Delete'}
        </button>
      </div>
      {feedback && <p className="message success">{feedback}</p>}
    </div>
  );
}

export default TaskCard;
