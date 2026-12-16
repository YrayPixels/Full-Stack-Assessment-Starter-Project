import { pool } from '../../src/db.js';

const TASK_COLUMNS =
    'TaskID AS id, Title AS title, Description AS description, ' +
    'Status AS status, Priority AS priority, CreatedAt AS "createdAt"';

export async function listTasks() {
    const { rows } = await pool.query(
        `SELECT ${TASK_COLUMNS} FROM Tasks ORDER BY CreatedAt DESC, TaskID DESC`
    );
    return rows;
}

export async function getTaskById(id) {
    const { rows } = await pool.query(
        `SELECT ${TASK_COLUMNS} FROM Tasks WHERE TaskID = $1`,
        [id]
    );
    return rows[0] ?? null;
}

export async function createTask({ title, description = null, status = 'pending', priority = 'medium' }) {
    const { rows } = await pool.query(
        `INSERT INTO Tasks (Title, Description, Status, Priority)
     VALUES ($1, $2, $3, $4)
     RETURNING ${TASK_COLUMNS}`,
        [title, description, status, priority]
    );
    return rows[0];
}

export async function updateTask(id, { title, description = null, status = 'pending', priority = 'medium' }) {
    const { rows } = await pool.query(
        `UPDATE Tasks
        SET Title = $1, Description = $2, Status = $3, Priority = $4
      WHERE TaskID = $5
      RETURNING ${TASK_COLUMNS}`,
        [title, description, status, priority, id]
    );
    return rows[0] ?? null;
}

export async function deleteTask(id) {
    const { rowCount } = await pool.query('DELETE FROM Tasks WHERE TaskID = $1', [id]);
    return rowCount > 0;
}
