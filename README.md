# Issue Tracker – MERN Stack

A full-stack bug and issue tracking application built using MongoDB, Express.js, React, and Node.js.

> Developed for the Frigga Cloud Software Developer Intern Assessment.

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-black?logo=github)](https://github.com/Revanth9911/issue-tracker)
[![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)](#tech-stack)
[![Tests](https://img.shields.io/badge/Backend%20Tests-25%20Passed-success)](#testing)

## 1. Project Overview

Software teams often track bugs through chat messages or spreadsheets. This can lead to missed issues, unclear ownership, and confusion about progress.

Issue Tracker provides a centralized dashboard to create, organize, search, filter, and manage software issues through a controlled workflow.

The application supports issue priorities, assignees, pagination, status tracking, and backend validation.

## 2. Key Features

- Create, view, edit, and delete issues.
- Manage issue title, description, priority, and assignee.
- Controlled status workflow:
  `Open → In Progress → Resolved → Closed`
- Prevent invalid status transitions.
- Closed issues are read-only:
  - Edit button hidden in the frontend.
  - Backend rejects PATCH requests with HTTP 409.
- Search issues by title and description.
- Filter issues by status and priority.
- Paginated issue listing.
- Dashboard counts for each issue status.
- Client-side and server-side validation.
- Centralized API error handling.
- Automated backend API tests.

## 3. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API Testing | Jest, Supertest |
| Test Database | mongodb-memory-server |
| Version Control | Git, GitHub |
| AI Development | Code0 VS Code Extension |

## 4. System Architecture

```text
             React Frontend
                (Vite)
                  |
             HTTP Requests
                  |
                  v
             Express API
                  |
             API Routes
                  |
             Controllers
                  |
          Validation & Rules
                  |
             Mongoose
                  |
                  v
              MongoDB
```

### Project Structure

```text
issue-tracker/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── issueController.js
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   └── validateObjectId.js
│   │   ├── models/
│   │   │   └── Issue.js
│   │   ├── routes/
│   │   │   └── issueRoutes.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   └── workflow.js
│   │   ├── app.js
│   │   └── server.js
│   └── tests/
│       └── issues.test.js
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Filters.jsx
│       │   ├── IssueCard.jsx
│       │   ├── IssueForm.jsx
│       │   └── StatsBar.jsx
│       ├── App.jsx
│       ├── api.js
│       └── main.jsx
│
├── screenshots/
│   ├── dashboard.png
│   ├── filter.png
│   ├── validation.png
│   └── closed-issue-readonly.png
│
├── .gitignore
└── README.md
```

## 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/issues` | List issues with search, filters, and pagination |
| GET | `/api/issues/stats` | Get counts for each status |
| GET | `/api/issues/:id` | Get a specific issue |
| POST | `/api/issues` | Create a new issue |
| PATCH | `/api/issues/:id` | Update issue fields or status |
| DELETE | `/api/issues/:id` | Delete an issue |

### Query Parameters

The issue listing endpoint supports:

- `status` – Filter by issue status.
- `priority` – Filter by priority.
- `q` – Search title and description.
- `page` – Select page number.
- `limit` – Set the number of issues per page.

Example:

```text
GET /api/issues?status=Open&priority=High&page=1&limit=10
```

## 6. Installation and Setup

### Prerequisites

- Node.js 18 or later.
- npm.
- MongoDB local installation or MongoDB Atlas.
- Git.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Revanth9911/issue-tracker.git
cd issue-tracker
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

Create a `.env` file by copying `.env.example`.

On Windows Command Prompt:

```cmd
copy .env.example .env
```

Configure the MongoDB connection string in `.env` according to the example file.

### Step 3: Install Frontend Dependencies

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

### Step 4: Start the Backend

From the backend directory:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### Step 5: Start the Frontend

From the frontend directory:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

Open the frontend URL in your browser to use the application.

## 7. Testing and Build

### Backend Tests

From the project root:

```bash
npm --prefix backend test
```

Latest verified result:

**25 tests passed, 25 total.**

### Frontend Production Build

```bash
npm --prefix frontend run build
```

Latest verified result:

**Production build completed successfully.**

## 8. Application Screenshots

### Main Dashboard

Displays issue counts, issue creation form, issue cards, and available filters.

![Issue Tracker Dashboard](screenshots/dashboard.png)

### Priority Filtering

Demonstrates filtering issues by priority.

![Priority Filtering](screenshots/filter.png)

### Form Validation

Demonstrates validation when a required issue title is missing.

![Form Validation](screenshots/validation.png)

### Closed Issues – Read-only

Demonstrates that Closed issues do not display an Edit button.

![Closed Issue Read Only](screenshots/closed-issue-readonly.png)

## 9. AI-Assisted Development Experience – Code0

The Code0 VS Code extension was used during development to inspect the application, plan improvements, implement fixes, and review changes.

### Activity 1 – Code Review and Bug Analysis

**Task:** Inspect the existing issue tracker and identify potential bugs.

**Code0 contribution:**
- Reviewed application behavior and source code.
- Identified potential issues involving pagination, search responses, statistics loading, and malformed query parameters.
- Helped identify areas requiring further investigation.

**Outcome:** Used the review findings to guide subsequent improvements.

### Activity 2 – Closed Issues Read-only

**Task:** Prevent users from editing issues after they reach Closed status.

**Code0 contribution:**
- Hid the Edit button for Closed issues in the frontend.
- Added a backend guard that returns HTTP 409 for PATCH requests on Closed issues.
- Added a regression test verifying the issue remains unchanged.

**Outcome:** Closed issues are protected at both frontend and backend levels.

### Activity 3 – Search Query Validation

**Task:** Handle invalid repeated search query parameters.

**Code0 contribution:**
- Added validation for non-string search query values.
- Added HTTP 400 handling for invalid repeated query parameters.
- Added a regression test for repeated `q` parameters.

**Outcome:** Invalid search input is rejected with a clear client error instead of causing a server error.

### Activity 4 – Pagination Recovery

**Task:** Improve pagination behavior after issue deletion or status changes.

**Code0 contribution:**
- Updated frontend pagination handling.
- Added recovery when the current page exceeds the available page count after an issue update or deletion.

**Outcome:** The application returns to a valid page instead of remaining on an empty, invalid page.

### Development and Verification

- Reviewed Code0-generated code changes.
- Used separate Git branches for improvements.
- Created and merged two GitHub pull requests.
- Ran backend tests and frontend production builds.
- Verified the final changes on the `main` branch.

## 10. Known Limitations

- No authentication or user account system.
- Assignee is currently free text.
- No issue comments or audit history.
- Search uses case-insensitive regex matching, which may need optimization for very large collections.
- Frontend automated tests are not currently included; frontend behavior was checked manually.

## 11. Future Improvements

- User authentication and role-based access.
- Team-based issue assignment.
- Issue comments and activity history.
- Notifications for status changes.
- Dashboard analytics and reporting.
- Frontend automated testing.

## 12. GitHub Repository

**Source Code:**  
https://github.com/Revanth9911/issue-tracker

**Pull Requests:**
- PR #1 – Closed issues read-only.
- PR #2 – Search validation and pagination recovery.

---

**Developed for the Frigga Cloud Software Developer Intern Assessment.**