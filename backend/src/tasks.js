import { Router } from 'express';
import {
    listTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
} from '../utils/db/task.utils.db.js';

export const tasksRouter = Router();

const VALID_STATUSES = new Set(['pending', 'completed']);
const VALID_PRIORITIES = new Set(['low', 'medium', 'high']);

function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function parseTaskInput(body) {
    const { title, description, status, priority } = body ?? {};

    if (typeof title !== 'string' || title.trim() === '') {
        return { error: 'Title must be a non-empty string' };
    }

    if (status !== undefined && !VALID_STATUSES.has(status)) {
        return { error: 'Status must be "pending" or "completed"' };
    }

    if (priority !== undefined && !VALID_PRIORITIES.has(priority)) {
        return { error: 'Priority must be "low", "medium" or "high"' };
    }

    const input = { title: title.trim() };
    if (description !== undefined) input.description = description === null ? null : String(description);
    if (status !== undefined) input.status = status;
    if (priority !== undefined) input.priority = priority;
    return input;
}

// GET /api/tasks
tasksRouter.get('/', async (_req, res, next) => {
    try {
        const tasks = await listTasks();
        res.status(200).json(tasks);
    } catch (err) {
        next(err);
    }
});

// GET /api/tasks/:id
tasksRouter.get('/:id', async (req, res, next) => {
    try {
        const id = parseId(req.params.id);
        if (id === null) return res.status(400).json({ error: 'Invalid task ID' });

        const task = await getTaskById(id);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.status(200).json(task);
    } catch (err) {
        next(err);
    }
});

tasksRouter.post('/', async (req, res, next) => {
    try {
        const input = parseTaskInput(req.body);
        if (input.error) return res.status(400).json({ error: input.error });

        const task = await createTask(input);
        res.status(201).json(task);
    } catch (err) {
        next(err);
    }
});

tasksRouter.put('/:id', async (req, res, next) => {
    try {
        const id = parseId(req.params.id);
        if (id === null) return res.status(400).json({ error: 'Invalid task ID' });

        const input = parseTaskInput(req.body);
        if (input.error) return res.status(400).json({ error: input.error });

        const task = await updateTask(id, input);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.status(200).json(task);
    } catch (err) {
        next(err);
    }
});

tasksRouter.delete('/:id', async (req, res, next) => {
    try {
        const id = parseId(req.params.id);
        if (id === null) return res.status(400).json({ error: 'Invalid task ID' });

        const deleted = await deleteTask(id);
        if (!deleted) return res.status(404).json({ error: 'Task not found' });
        res.status(204).end();
    } catch (err) {
        next(err);
    }
});
