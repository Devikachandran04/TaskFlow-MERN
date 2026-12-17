# TaskFlow – Student Task Manager

A full-stack **MERN** web application that helps students organize academic assignments, deadlines, and daily activities through a simple dashboard.

TaskFlow uses MongoDB, Express.js, React, and Node.js to provide a centralized platform for creating, managing, tracking, and completing tasks.

---

## Problem Statement

Students often manage assignments, examinations, and academic activities through scattered notes and reminders. This makes it difficult to track deadlines, identify pending work, and monitor completed activities.

TaskFlow addresses this problem through a centralized dashboard where students can create tasks, assign priorities and deadlines, update their progress, and manage their daily activities efficiently.

---

## Features

- **Dashboard Statistics:** Displays total, pending, and completed task counts.
- **Add Task:** Create tasks with a title, optional description, priority, and deadline.
- **View Tasks:** Displays task details, priority, deadline, and status.
- **Edit Task:** Update existing task information through a pre-populated form.
- **Delete Task:** Remove tasks with a confirmation dialog.
- **Complete / Reopen Task:** Toggle tasks between Pending and Completed.
- **Task Filtering:** Filter tasks by All, Pending, and Completed.
- **Overdue Detection:** Identifies pending tasks whose deadlines have passed.
- **Form Validation:** Validates required fields and accepted values.
- **Error Handling:** Displays appropriate messages for API and validation errors.
- **Responsive Interface:** Provides a clean dashboard layout with a light theme and purple/lavender accents.

---

## Technologies Used

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, JavaScript, HTML5, CSS3 |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Configuration | dotenv |
| Middleware | CORS |
| Development | VS Code, CodeZero |

---

## MERN Architecture

```text
React Frontend (Client)
        |
        | Axios HTTP Requests
        v
Express REST API (Server)
        |
        | Mongoose ODM
        v
MongoDB Database
```

- **React:** Provides the user interface and task management dashboard.
- **Axios:** Handles communication between the frontend and backend.
- **Express.js:** Provides REST API endpoints for task operations.
- **Node.js:** Runs the backend application.
- **Mongoose:** Defines the task schema, validation, and database operations.
- **MongoDB:** Stores task information persistently.

The frontend and backend run separately and communicate through HTTP requests.

---

## Project Folder Structure

```text
TaskFlow/
|
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── test/
│   │   └── smoke.test.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── screenshots/
├── .gitignore
└── README.md
```

---

## Database Schema

**Collection:** `tasks`

| Field | Type | Description |
|---|---|---|
| title | String | Required task title, maximum 120 characters |
| description | String | Optional description, maximum 1000 characters |
| priority | String | Low, Medium, or High |
| deadline | Date | Required task deadline |
| status | String | Pending or Completed |
| createdAt | Date | Automatically generated creation timestamp |
| updatedAt | Date | Automatically generated update timestamp |

Mongoose timestamps are used to maintain creation and update dates.

---

## API Documentation

**Base URL:** `http://localhost:5000/api`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| PATCH | `/api/tasks/:id/complete` | Toggle task completion status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | Check API and database status |

### Example API Request

Create a task:

```json
{
  "title": "Complete Assignment",
  "description": "Finish the database assignment",
  "priority": "High",
  "deadline": "2026-12-25T18:00:00.000Z"
}
```

Example successful response:

```json
{
  "success": true,
  "data": {
    "_id": "example_task_id",
    "title": "Complete Assignment",
    "description": "Finish the database assignment",
    "priority": "High",
    "status": "Pending"
  }
}
```

---

## Installation and Setup

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB local installation or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Devikachandran04/TaskFlow-MERN.git
cd TaskFlow
```

### 2. Configure MongoDB

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
PORT=5000
```

For MongoDB Atlas, use your own connection string:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/taskflow
PORT=5000
```

Replace the placeholders with your own MongoDB credentials.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 3. Run the Backend

Open a terminal:

```bash
cd server
npm install
npm start
```

The backend runs at:

`http://localhost:5000`

### 4. Run the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite development URL in your browser:

`http://localhost:5173`

Both frontend and backend must be running to use the application.

---

## Screenshots

The following screenshots demonstrate the TaskFlow application and its main functionalities.

1. Application dashboard and task list.
2. Task creation interface.
3. Task details and entry.
4. Editing an existing task.
5. Task management interface.

Screenshots are included in the `screenshots/` directory.

---

## Testing and Verification

### Backend API Tests

The project includes a backend smoke test file:

`server/test/smoke.test.js`

The test suite is intended to check API functionality, including:

- Creating tasks.
- Retrieving tasks.
- Updating tasks.
- Completing and reopening tasks.
- Deleting tasks.
- Handling invalid task IDs.
- Handling missing task records.
- Validating task inputs.
- Handling unknown routes.

Run the test file using:

```bash
cd server
node test/smoke.test.js
```

### Manual Application Verification

The application was tested through its user interface and backend connection.

Verified functionality includes:

- Creating a task.
- Saving task information in MongoDB.
- Retrieving tasks.
- Editing an existing task.
- Connecting the React frontend to the Express API.
- Connecting the backend to MongoDB through Mongoose.

---

## Known Limitations

- The application is designed for single-user task management and does not currently include user authentication.
- The dashboard retrieves tasks without pagination.
- The application requires an active backend and MongoDB connection.
- Automated end-to-end browser testing is not included.

---

## AI Development Experience – CodeZero

CodeZero, a VS Code extension, was used during the development and review of the TaskFlow application.

Four development activities were completed using CodeZero.

### Activity 1 – MERN Project Architecture Review

**Objective:** Review the overall architecture and implementation of the TaskFlow application.

**Areas reviewed:**
- React frontend structure and Axios API integration.
- Express REST API routes and controllers.
- MongoDB connection and Mongoose schema validation.
- Error handling and security considerations.
- Existing bugs and incomplete functionality.

**Outcome:** Reviewed the frontend-backend architecture, database operations, validation mechanisms, and identified security considerations involving environment credentials.

### Activity 2 – Task Creation and Editing Review

**Objective:** Review the task creation and editing functionality.

**Files inspected:**
- TaskForm.jsx
- useTasks.js
- taskService.js
- taskController.js
- Task.js

**Checks performed:**
- Required-field validation.
- Invalid deadline handling.
- Editing existing tasks.
- API error handling and display.
- Form state reset after successful submission.

**Outcome:** No critical bugs were identified during the review. Minor improvements were suggested for consistent deadline error messages, update-field validation, and saving-state management.

### Activity 3 – Backend API Reliability and Security Review

**Objective:** Review the Express backend for API reliability, security, and error handling.

**Files inspected:**
- server.js
- taskRoutes.js
- taskController.js
- errorMiddleware.js
- db.js

**Checks performed:**
- Invalid API request handling.
- MongoDB connection failure handling.
- CORS configuration.
- Request body validation.
- Error message security.
- Invalid MongoDB IDs and missing task handling.

**Outcome:** The review identified potential improvements involving unrestricted CORS configuration, explicit update-field whitelisting, empty update request validation, and Mongoose configuration compatibility.

### Activity 4 – Backend Test Suite Review

**Objective:** Review the existing backend smoke tests.

**File inspected:**
- server/test/smoke.test.js

**Areas reviewed:**
- Task creation with valid and invalid data.
- Retrieving all tasks and individual tasks.
- Updating existing tasks.
- Completing and reopening tasks.
- Deleting tasks.
- Invalid MongoDB IDs and nonexistent tasks.
- Database and API error handling.

**Outcome:** CodeZero identified missing test cases, particularly invalid IDs across different endpoints, unsuccessful update requests, invalid deadlines, empty update bodies, and health endpoint testing. It recommended additional tests to improve API test coverage.

---

## Future Improvements

- Add user authentication and individual task management.
- Introduce pagination for larger task collections.
- Add task search functionality.
- Improve automated API and frontend testing.
- Add reminders and notifications for upcoming deadlines.

---

## License

MIT License – Developed for educational and technical assessment purposes.
