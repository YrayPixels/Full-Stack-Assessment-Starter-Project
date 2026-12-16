import React, { useEffect, useState } from 'react';
import { API_URL } from '../consts/constants';
import { completeTask, createTask, deleteTask, uncompleteTask, updateTask } from '../utils/task.utils';
import { List } from './components/List';

const DEFAULT_PAGE_SIZE = 5;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
  });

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

  useEffect(() => {
    setPage(1);
  }, [filterStatus, filterPriority, pageSize]);

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await createTask(API_URL, title, description, priority);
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
      await completeTask(API_URL, task);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUncomplete(task) {
    setError('');
    try {
      await uncompleteTask(API_URL, task);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(task) {
    setError('');
    try {
      await deleteTask(API_URL, task);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(task) {
    setEditingId(task.id);
    setEditValues({
      title: task.title,
      description: task.description ?? '',
      priority: task.priority,
      status: task.status,
    });
  }

  function cancelEdit() {
    setEditingId(null);
  }

  async function handleSaveEdit(task) {
    if (!editValues.title.trim()) {
      setError('Title is required');
      return;
    }
    setError('');
    try {
      await updateTask(API_URL, task, {
        title: editValues.title.trim(),
        description: editValues.description.trim() || null,
        priority: editValues.priority,
        status: editValues.status,
      });
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = filterStatus === 'all' || task.status === filterStatus;
    const priorityMatch = filterPriority === 'all' || task.priority === filterPriority;
    return statusMatch && priorityMatch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageTasks = filteredTasks.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <main style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'system-ui', padding: '0 16px' }}>
      <h1>Task Management Assessment</h1>

      <form onSubmit={handleCreate} style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: '1 1 160px', padding: 8 }}
          required
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ flex: '2 1 240px', padding: 8 }}
          required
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

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ padding: 8 }}>
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} style={{ padding: 8 }}>
          <option value="all">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {error && <p style={{ color: '#b00020', fontWeight: 600 }}>{error}</p>}
      {loading && <p>Loading tasks…</p>}

      {!loading && filteredTasks.length === 0 && !error && <p>No tasks found.</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {pageTasks.map((task) => (
          <List
            key={task.id}
            task={task}
            isEditing={editingId === task.id}
            editValues={editValues}
            onEditChange={setEditValues}
            onSaveEdit={handleSaveEdit}
            onCancelEdit={cancelEdit}
            onEdit={startEdit}
            handleComplete={handleComplete}
            handleUncomplete={handleUncomplete}
            handleDelete={handleDelete}
          />
        ))}
      </ul>

      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16 }}>
          <button onClick={() => setPage(currentPage - 1)} disabled={currentPage <= 1} style={{ padding: 8 }}>
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage >= totalPages}
            style={{ padding: 8 }}
          >
            Next
          </button>
          <label style={{ marginLeft: 16 }}>
            Per page:
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              style={{ marginLeft: 8, padding: 4 }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>
        </div>
      )}
    </main>
  );
}
