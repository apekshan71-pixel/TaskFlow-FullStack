import { useState } from 'react';

const API_BASE_URL = 'https://taskflow-backend-zt4k.onrender.com';

function TaskCard({ task, onRefresh }) {

  const token = localStorage.getItem('token');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleStatusChange = async (event) => {

    const newStatus = event.target.value;

    setBusy(true);
    setError('');

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/tasks/${task.id}`,
        {
          method: 'PUT',

          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },

          body: JSON.stringify({
            title: task.title,
            description: task.description,
            status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to update task');
      }

      onRefresh();

    } catch (error) {

      setError(error.message);

    } finally {

      setBusy(false);

    }
  };

  const handleDelete = async () => {

    setBusy(true);
    setError('');

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/tasks/${task.id}`,
        {
          method: 'DELETE',

          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }

      onRefresh();

    } catch (error) {

      setError(error.message);

    } finally {

      setBusy(false);

    }
  };

  const statusClass =
    task.status === 'Completed'
      ? 'task-card completed'
      : task.status === 'In Progress'
        ? 'task-card in-progress'
        : 'task-card pending';

  return (

    <div className={statusClass}>

      <div className="task-card-top">

        <span className="status-pill">
          {task.status}
        </span>

        <span className="task-date">
          {task.created_at &&
            new Date(task.created_at)
              .toLocaleDateString()}
        </span>

      </div>

      <h3>
        {task.title}
      </h3>

      <p>
        {task.description ||
          'No description provided.'}
      </p>

      <div className="task-actions">

        <select
          value={task.status}
          onChange={handleStatusChange}
          disabled={busy}
        >

          <option value="Pending">
            Pending
          </option>

          <option value="In Progress">
            In Progress
          </option>

          <option value="Completed">
            Completed
          </option>

        </select>

        <button
          className="danger-btn"
          onClick={handleDelete}
          disabled={busy}
        >
          {busy ? 'Working...' : 'Delete'}
        </button>

      </div>

      {error && (
        <p className="message error">
          {error}
        </p>
      )}

    </div>

  );
}

export default TaskCard;