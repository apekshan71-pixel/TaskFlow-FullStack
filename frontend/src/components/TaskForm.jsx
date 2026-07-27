import { useState } from 'react';

const API_BASE_URL = 'https://taskflow-backend-zt4k.onrender.com';

function TaskForm({ onTaskCreated }) {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');
    setSuccess('');
    setLoading(true);

    try {

      const token = localStorage.getItem('token');

      const response = await fetch(
        `${API_BASE_URL}/api/tasks`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },

          body: JSON.stringify({
            title,
            description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Unable to create task');
        return;
      }

      setTitle('');
      setDescription('');

      setSuccess('Task created successfully.');

      onTaskCreated();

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

    <form
      className="task-form-card"
      onSubmit={handleSubmit}
    >

      <div className="form-group">

        <label>Task Title</label>

        <input
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          required
        />

      </div>

      <div className="form-group">

        <label>Description</label>

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

      </div>

      {error && (
        <p className="message error">
          {error}
        </p>
      )}

      {success && (
        <p className="message success">
          {success}
        </p>
      )}

      <button
        className="primary-btn"
        type="submit"
        disabled={loading}
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>

    </form>

  );
}

export default TaskForm;