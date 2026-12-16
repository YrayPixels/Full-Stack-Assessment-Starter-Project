import React from 'react';

export function List({ task, handleDelete, handleComplete }) {
    return (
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
    )
}