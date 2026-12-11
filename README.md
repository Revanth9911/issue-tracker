# Issue Tracker – MERN Stack

A full-stack issue and bug tracking application built using MongoDB, Express.js, React, and Node.js.

**Developed for the Frigga Cloud Software Developer Intern Assessment.**

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-black?logo=github)](https://github.com/Revanth9911/issue-tracker)
[![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)](#tech-stack)
[![Backend Tests](https://img.shields.io/badge/Backend%20Tests-25%20Passed-success)](#testing)

---

## 1. Project Overview

Issue Tracker is a web-based application designed to help teams manage software bugs and development issues in one centralized platform.

It allows users to create, update, search, filter, and track issues through a structured status workflow.

The application provides a simple dashboard with issue statistics, priority management, pagination, and validation.

## 2. Key Features

- Create, view, edit, and delete issues.
- Manage issue title, description, priority, and assignee.
- Track issues through a controlled workflow:
  - Open
  - In Progress
  - Resolved
  - Closed
- Prevent invalid status transitions.
- Closed issues are read-only.
- Hide the Edit button for Closed issues.
- Reject API update requests for Closed issues with HTTP 409.
- Search issues by title and description.
- Filter issues by status and priority.
- Paginated issue listing.
- Dashboard statistics for each issue status.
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
| AI Development Tool | Code0 VS Code Extension |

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
                Routes
                   |
                   v
              Controllers
                   |
           Validation & Rules
                   |
                   v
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
│   ├── list.png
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
| GET | `/api/issues` | Retrieve issues with filters, search, and pagination |
| GET | `/api/issues/stats` | Retrieve counts for each status |
| GET | `/api/issues/:id` | Retrieve a specific issue |
| POST | `/api/issues` | Create a new issue |
| PATCH | `/api/issues/:id` | Update an issue |
| DELETE | `/api/issues/:id` | Delete an issue |

### Supported Query Parameters

- `status` – Filter by issue status.
- `priority` – Filter by issue priority.
- `q` – Search issue titles and descriptions.
- `page` – Specify the page number.
- `limit` – Specify the number of issues per page.

Example:

```http
GET /api/issues?status=Open&priority=High&page=1&limit=10
```

## 6. Installation and Setup

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB local installation or MongoDB Atlas
- Git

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

Create a `.env` file using the provided example:

**Windows Command Prompt:**

```cmd
copy .env.example .env
```

Configure the required environment variables and MongoDB connection string in `.env`.

### Step 3: Install Frontend Dependencies

Open another terminal from the project root:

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

Open the frontend URL in your browser.

## 7. Testing

Run the backend test suite from the project root:

```bash
npm --prefix backend test
```

### Latest Backend Test Results

**25 tests passed out of 25.**

The tests cover:

- Issue creation and validation.
- Issue listing and pagination.
- Status and priority filtering.
- Search functionality.
- Invalid and repeated search query parameters.
- Issue updates and status workflow.
- Closed issue protection.
- Issue deletion.
- Dashboard statistics.
- Unknown routes.

### Frontend Production Build

Run:

```bash
npm --prefix frontend run build
```

**Result:** Production build completed successfully.

## 8. Application Screenshots

### 8.1 Main Dashboard

Displays issue statistics, issue cards, issue creation form, and filters.

![Issue Tracker Dashboard](screenshots/list.png)

### 8.2 Priority Filtering

Demonstrates filtering issues based on priority.

![Priority Filtering](screenshots/filter.png)

### 8.3 Form Validation

Demonstrates validation when a required issue title is missing.

![Form Validation](screenshots/validation.png)

### 8.4 Closed Issues – Read-only

Demonstrates that Closed issues do not display an Edit button.

![Closed Issue Read Only](screenshots/closed-issue-readonly.png)

## 9. AI-Assisted Development Experience – Code0

The Code0 VS Code extension was used during development to inspect the application, plan improvements, implement changes, and review the results.

### Activity 1 – Code Review and Bug Analysis

**Objective:** Review the existing application and identify potential bugs.

**Code0 contribution:**
- Inspected the issue tracker implementation.
- Identified potential problems involving pagination, search responses, statistics loading, and malformed query parameters.
- Helped identify areas requiring further investigation.

**Outcome:** Used the review findings to guide subsequent improvements.

### Activity 2 – Closed Issues Read-only

**Objective:** Prevent editing issues after they reach Closed status.

**Code0 contribution:**
- Hid the Edit button for Closed issues in the frontend.
- Added a backend guard to reject PATCH requests for Closed issues with HTTP 409.
- Added a regression test to verify that a Closed issue remains unchanged.

**Outcome:** Closed issues are protected at both frontend and backend levels.

### Activity 3 – Search Query Validation

**Objective:** Handle invalid repeated search query parameters.

**Code0 contribution:**
- Added validation for non-string search query values.
- Added HTTP 400 handling for invalid repeated query parameters.
- Added a regression test for repeated `q` parameters.

**Outcome:** Invalid search parameters are rejected instead of causing a server error.

### Activity 4 – Pagination Recovery

**Objective:** Improve pagination behavior after issue deletion or status changes.

**Code0 contribution:**
- Updated frontend pagination handling.
- Added recovery when the current page exceeds the available page count after an issue update or deletion.

**Outcome:** The application returns to a valid page instead of remaining on an empty page.

### Development and Verification

- Reviewed Code0-generated changes.
- Used separate Git branches for improvements.
- Created and merged two GitHub pull requests.
- Ran backend tests.
- Ran the frontend production build.
- Verified the changes on the `main` branch.

## 10. Known Limitations

- No authentication or user account system.
- Assignee is currently free text.
- No issue comments or activity history.
- Frontend automated tests are not currently included.

## 11. Future Enhancements

- User authentication and role-based access.
- Team-based issue assignment.
- Issue comments and activity history.
- Notifications for issue status changes.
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