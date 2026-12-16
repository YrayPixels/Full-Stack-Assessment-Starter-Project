# Full-Stack Developer Assessment Starter

This is intentionally **scaffolding, not a completed solution**. Both tracks have 180 minutes. Choose the assigned track and implement the requirements in the candidate paper.

## Requirements
Node.js 20+, npm, PostgreSQL 15+ (default). Create a local database `task_assessment` and set `DATABASE_URL` in `backend/.env` from `.env.example`.

## Run
1. `cd backend && npm install && cp .env.example .env && npm run dev`
2. In a second terminal: `cd frontend && npm install && npm run dev`
3. Backend: http://localhost:3001/health; frontend: http://localhost:5173
4. `cd backend && npm test`

## Database
Run `sql/00_seed.sql` against `task_assessment` after creating the database. This creates a **minimal starter table**, not the complete candidate schema. Senior candidates should extend it with Users, Tasks and TaskAudit. The SQL scripts are PostgreSQL-specific; use PostgreSQL for a consistent cohort.

## Candidate work
- Junior: JavaScript utilities, five CRUD endpoints, SQL queries, React task UI, tests, Git history.
- Senior: aggregation utility, JWT authentication, authorization, pagination, user assignment, audit transaction, SQL joins/indexes, React dashboard, tests, Git history.

## Implemented (Junior track)
- `backend/utils/task.utils.js` — pure task utilities (`getCompletedTasks`, `countPendingTasks`, `getHighPriorityTasks`, `sortTasksByTitle`, `summary`).
- `backend/src/tasks.js` + `backend/utils/db/task.utils.db.js` — the five JSON CRUD endpoints backed by PostgreSQL.
- `sql/01_task.sql` — schema, sample rows and the required SELECT queries.
- `frontend/src/App.jsx` — task list, create form, complete/delete actions, loading and error states.
- `backend/tests/` — unit tests for the utilities and API tests for `POST /api/tasks`.

## Limitations
- No authentication or authorization (senior track).
- No pagination or status filtering on `GET /api/tasks`; the endpoint returns all rows.
- `PUT /api/tasks/:id` is a full replacement and requires a non-empty `title`.
- The frontend assumes the backend is at `http://localhost:3001` and relies on CORS from `http://localhost:5173`.
- Validation is limited to title, status and priority; `description` is stored as-is (null or string).

## Assessment administration
- Distribute a fresh copy per candidate; initialize each candidate's Git repository before the session or ask candidates to initialize it.
- Provide the candidate paper separately; never include the confidential marking guide.
- Do not supply working answers or hidden tests to candidates.
- Preinstall dependencies and validate DB connectivity on assessment machines.
- No real credentials; `.env` is excluded by `.gitignore`.

## API contract (to implement)
Junior: GET /api/tasks, GET /api/tasks/:id, POST /api/tasks, PUT /api/tasks/:id, DELETE /api/tasks/:id.
Senior: POST /api/auth/login, GET /api/tasks?status=pending&page=1&limit=10, POST/PUT/DELETE /api/tasks, GET /api/users/:id/tasks.
