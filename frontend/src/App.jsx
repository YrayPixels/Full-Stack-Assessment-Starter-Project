import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3001/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function loadTasks() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Failed to load tasks (${res.status})`);
      setTasks(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || null,
          priority,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Failed to create task (${res.status})`);
      }
      setTitle('');
      setDescription('');
      setPriority('medium');
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleComplete(task) {
    setError('');
    try {
      const res = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: task.title,
          description: task.description,
          status: 'completed',
          priority: task.priority,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Failed to update task (${res.status})`);
      }
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(task) {
    setError('');
    try {
      const res = await fetch(`${API_URL}/${task.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`Failed to delete task (${res.status})`);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'system-ui', padding: '0 16px' }}>
      <h1>Task Management Assessment</h1>

      <form onSubmit={handleCreate} style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: '1 1 160px', padding: 8 }}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ flex: '2 1 240px', padding: 8 }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: 8 }}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" disabled={submitting} style={{ padding: 8 }}>
          {submitting ? 'Adding...' : 'Add Task'}
        </button>
      </form>

      {error && <p style={{ color: '#b00020', fontWeight: 600 }}>{error}</p>}
      {loading && <p>Loading tasks…</p>}

      {!loading && tasks.length === 0 && !error && <p>No tasks yet.</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              marginBottom: 8,
              border: '1px solid #ddd',
              borderRadius: 8,
            }}
          >
            <div style={{ flex: 1 }}>
              <strong style={{ textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>
                {task.title}
              </strong>
              <div style={{ fontSize: 13, color: '#555' }}>
                {task.status} · {task.priority}
              </div>
            </div>
            {task.status !== 'completed' && (
              <button onClick={() => handleComplete(task)} style={{ padding: 6 }}>
                Complete
              </button>
            )}
            <button onClick={() => handleDelete(task)} style={{ padding: 6 }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
