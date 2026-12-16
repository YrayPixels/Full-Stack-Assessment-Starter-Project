import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCompletedTasks,
  countPendingTasks,
  getHighPriorityTasks,
  sortTasksByTitle,
  summary,
} from '../utils/task.utils.js';

const sample = [
  { id: 1, title: 'Fix login bug', status: 'completed', priority: 'high' },
  { id: 2, title: 'Build dashboard', status: 'pending', priority: 'medium' },
  { id: 3, title: 'Update API', status: 'completed', priority: 'high' },
  { id: 4, title: 'Write tests', status: 'pending', priority: 'low' },
];

test('countPendingTasks returns the number of pending tasks', () => {
  assert.equal(countPendingTasks(sample), 2);
});

test('getCompletedTasks returns only completed tasks', () => {
  assert.deepEqual(
    getCompletedTasks(sample).map((t) => t.id),
    [1, 3]
  );
});

test('getHighPriorityTasks returns only high-priority tasks', () => {
  assert.deepEqual(
    getHighPriorityTasks(sample).map((t) => t.id),
    [1, 3]
  );
});

test('sortTasksByTitle sorts alphabetically without mutating input', () => {
  const input = [
    { id: 1, title: 'Beta', status: 'pending', priority: 'low' },
    { id: 2, title: 'Alpha', status: 'pending', priority: 'low' },
  ];
  const sorted = sortTasksByTitle(input);
  assert.deepEqual(sorted.map((t) => t.title), ['Alpha', 'Beta']);
  assert.deepEqual(input.map((t) => t.title), ['Beta', 'Alpha']);
});

test('summary returns total, completed and pending counts', () => {
  assert.deepEqual(summary(sample), { total: 4, completed: 2, pending: 2 });
});
