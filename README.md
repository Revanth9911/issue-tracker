# Issue Tracker

A full-stack bug/issue tracker built with the MERN stack (MongoDB, Express.js, React, Node.js). Teams can log issues, set priorities, assign owners and move issues through a controlled status workflow.

> Built for the Frigga Cloud Software Developer Intern assessment.

## Problem it solves

Small teams often track bugs in chat threads or spreadsheets, so issues get lost and nobody knows what state they are in. This app gives a single place to create issues, see what is open, and enforce a clear lifecycle: **Open → In Progress → Resolved → Closed**.

## Features

- Create, view, edit and delete issues (title, description, priority, assignee)
- Enforced status workflow (no skipping steps; Closed is final; Resolved can be reopened)
- Search by text, filter by status and priority, paginated list
- Dashboard counts per status
- Validation on both client and server, with clear error messages
- Centralised API error handling (400 validation, 404 not found, 409 invalid transition, JSON errors)
- Automated API tests (Jest + Supertest + in-memory MongoDB)

## Tech stack

| Layer    | Tools                                   |
| -------- | --------------------------------------- |
| Database | MongoDB, Mongoose                       |
| Backend  | Node.js, Express.js                     |
| Frontend | React 18, Vite                          |
| Testing  | Jest, Supertest, mongodb-memory-server  |

## Architecture

```
issue-tracker/
├── backend/
│   ├── src/
│   │   ├── config/db.js              # Mongo connection
│   │   ├── models/Issue.js           # Schema + validation
│   │   ├── controllers/              # Request handling / business rules
│   │   ├── routes/issueRoutes.js     # Route definitions
│   │   ├── middleware/               # Error handler, ObjectId validation
│   │   ├── utils/                    # ApiError, status workflow rules
│   │   ├── app.js                    # Express app (importable for tests)
│   │   └── server.js                 # Entry point (DB connect + listen)
│   └── tests/issues.test.js
└── frontend/
    └── src/
        ├── api.js                    # Fetch wrapper + shared constants
        ├── App.jsx                   # State, data loading, layout
        └── components/               # IssueForm, IssueCard, Filters, StatsBar
```

Request flow: React → `/api/issues` (Vite proxy in dev) → Express route → controller → Mongoose model → MongoDB. Errors bubble to one central error-handling middleware that returns consistent JSON.

### API

| Method | Endpoint             | Description                                        |
| ------ | -------------------- | -------------------------------------------------- |
| GET    | `/api/issues`        | List. Query: `status`, `priority`, `q`, `page`, `limit` |
| GET    | `/api/issues/stats`  | Count of issues per status                         |
| GET    | `/api/issues/:id`    | Get one issue                                      |
| POST   | `/api/issues`        | Create (always starts as `Open`)                   |
| PATCH  | `/api/issues/:id`    | Update fields / move status (validated transition) |
| DELETE | `/api/issues/:id`    | Delete                                             |

## Setup and installation

**Prerequisites:** Node.js 18+, and MongoDB running locally *or* a MongoDB Atlas connection string.

```bash
git clone <your-repo-url>
cd issue-tracker

# Backend
cd backend
npm install
cp .env.example .env      # edit MONGODB_URI if needed
cd ..

# Frontend
cd frontend
npm install
```

## Running the application

Open two terminals:

```bash
# Terminal 1 - API on http://localhost:5000
cd backend && npm run dev

# Terminal 2 - UI on http://localhost:5173
cd frontend && npm run dev
```

## Running tests

```bash
cd backend
npm test
```

Tests start an in-memory MongoDB (downloads a MongoDB binary on first run, so it needs internet access once).

## Screenshots / demo

<!-- TODO: add 2-3 screenshots (list view, create form with validation error, filtered view) or a short GIF/Loom link -->

## Known limitations

- No authentication or user accounts; assignee is free text.
- No comment history or audit log on issues.
- Search uses a case-insensitive regex, which is fine at this scale but not suited to very large collections (a text index would be the next step).
- Frontend has no automated tests; it was checked manually.

## AI development experience (Code0)

<!--
TODO: Fill this section in yourself, with real examples from your own use of the Code0 VS Code extension.
Aim for 3-5 entries. For each one, write:
  1. Task        - what you asked Code0 to do
  2. How it helped - what it produced / sped up
  3. What I verified - how YOU checked it (ran it, read the code, wrote a test, found and fixed a problem)
  4. Outcome     - what ended up in the repo
Only list things you actually did.
-->

### 1. <task>
- **What I asked Code0:**
- **How it helped:**
- **What I verified myself:**
- **Outcome:**

### 2. <task>
- **What I asked Code0:**
- **How it helped:**
- **What I verified myself:**
- **Outcome:**

### 3. <task>
- **What I asked Code0:**
- **How it helped:**
- **What I verified myself:**
- **Outcome:**
