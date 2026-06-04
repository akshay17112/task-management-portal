# Task Management Portal

A full-stack task management app built with Node.js, React and PostgreSQL as part of a developer assessment.

## Tech Stack

- **Frontend:** React, Vite, plain CSS
- **Backend:** Node.js, Express
- **Database:** PostgreSQL

## Getting Started

### 1. Database setup

```bash
psql -U postgres -c "CREATE DATABASE taskmanager;"
psql -U postgres -d taskmanager < database/schema.sql
psql -U postgres -d taskmanager < database/seed.sql
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with your database password, then:

```bash
npm run dev
```

Runs on http://localhost:5000

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on http://localhost:5173

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in your values:

```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskmanager
DB_USER=postgres
DB_PASSWORD=your_password
CORS_ORIGIN=http://localhost:5173
```

## API Endpoints

```
GET    /api/tasks          - list tasks (supports ?page, ?limit, ?status, ?priority, ?search)
GET    /api/tasks/:id      - get single task
POST   /api/tasks          - create task
PUT    /api/tasks/:id      - update task
DELETE /api/tasks/:id      - delete task
DELETE /api/tasks/bulk     - bulk delete (send { ids: [...] })
GET    /api/tasks/stats    - dashboard counts
GET    /api/tasks/export   - download CSV
```

## Features

- Create, edit, delete tasks
- Filter by status and priority, search by title
- Pagination
- Form validation (client + server side)
- Completed tasks shown with strikethrough
- Bulk delete
- Export to CSV
- Dashboard showing task counts
- Dark mode
- Ctrl+N shortcut to open create form

## Postman Collection

Import `TaskManagement.postman_collection.json` into Postman to test all endpoints. The `base_url` variable is set to `http://localhost:5000/api` by default.
