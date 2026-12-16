import React from 'react';

const itemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '12px 16px',
  marginBottom: 8,
  border: '1px solid #ddd',
  borderRadius: 8,
};

export function List({
  task,
  isEditing,
  editValues,
  onEditChange,
  onSaveEdit,
  onCancelEdit,
  onEdit,
  handleComplete,
  handleUncomplete,
  handleDelete,
}) {

  if (isEditing) {
    return (
      <li key={task.id} style={itemStyle}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSaveEdit(task);
          }}
          style={{ display: 'flex', gap: 8, flex: 1, flexWrap: 'wrap' }}
        >
          <input
            placeholder="Title"
            value={editValues.title}
            onChange={(e) => onEditChange({ ...editValues, title: e.target.value })}
            style={{ flex: '1 1 160px', padding: 8 }}
          />
          <input
            placeholder="Description"
            value={editValues.description ?? ''}
            onChange={(e) => onEditChange({ ...editValues, description: e.target.value })}
            style={{ flex: '2 1 240px', padding: 8 }}
          />
          <select
            value={editValues.priority}
            onChange={(e) => onEditChange({ ...editValues, priority: e.target.value })}
            style={{ padding: 8 }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <select
            value={editValues.status}
            onChange={(e) => onEditChange({ ...editValues, status: e.target.value })}
            style={{ padding: 8 }}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <button type="submit" style={{ padding: 8 }}>Save</button>
          <button type="button" onClick={onCancelEdit} style={{ padding: 8 }}>Cancel</button>
        </form>
      </li>
    );
  }

  return (
    <li key={task.id} style={itemStyle}>
      <div style={{ flex: 1 }}>
        <strong style={{ textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>
          {task.title}
        </strong>
        {task.description && <div style={{ fontSize: 13, color: '#555' }}>{task.description}</div>}
        <div style={{ fontSize: 13, color: '#555' }}>
          {task.status} · {task.priority}
        </div>
      </div>
      <button onClick={() => onEdit(task)} style={{ padding: 6 }}>
        Edit
      </button>
      {task.status !== 'completed' ? (
        <button onClick={() => handleComplete(task)} style={{ padding: 6 }}>
          Complete
        </button>
      ) : (
        <button onClick={() => handleUncomplete(task)} style={{ padding: 6 }}>
          Uncomplete
        </button>
      )}
      <button onClick={() => handleDelete(task)} style={{ padding: 6 }}>
        Delete
      </button>
    </li>
  );
}
