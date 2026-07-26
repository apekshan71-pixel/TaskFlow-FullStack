import { useState } from 'react';

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    setLoading(true);

    const token = localStorage.getItem('token');
    const response = await fetch('https://taskflow-fullstack-0ff6.onrender.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, description }),
    });

    const data = await response.json();
    if (!response.ok) {
      setError(data.error || 'Unable to create task');
      setLoading(false);
      return;
    }

    setTitle('');
    setDescription('');
    setPriority('Medium');
    setSuccess('Task created successfully.');
    onTaskCreated();
    setLoading(false);
  };

  return (
    <form className="task-form-card" onSubmit={handleSubmit}>
      <div className="section-heading">
        <h2>Add New Task</h2>
        <p>Capture your next important step.</p>
      </div>
      <div className="form-group">
        <label htmlFor="title">Task Title</label>
        <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} required />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select id="priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      {error && <p className="message error">{error}</p>}
      {success && <p className="message success">{success}</p>}
      <button className="primary-btn" type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}

export default TaskForm;
