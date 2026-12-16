# Task Management System

A full-stack Task Management System built using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL. This application allows users to create, view, update, and delete tasks through RESTful APIs.

**Live Demo:** [Task Manager](https://task-manager-frontend-lovat-psi.vercel.app/)

**Backend API:** [Task Manager API](https://task-manager-backend-4e61.onrender.com/api/tasks/)

## Features

- Create new tasks with title, description, and priority.
- View all tasks.
- Update existing task details.
- Delete tasks.
- Manage task status (Pending / Completed).
- Store task data in a cloud-hosted MySQL database.
- RESTful API architecture.
- Frontend and backend separation.

## Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API
- mysql2

**Database**
- MySQL
- TiDB Cloud

**Tools & Deployment**
- Git and GitHub
- Thunder Client
- Render (Backend Hosting)
- Vercel (Frontend Hosting)

## Project Architecture

```text
Task_Manager/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── app.mjs
│   ├── package.json
│   ├── config/
│   │   └── db.mjs
│   ├── controllers/
│   │   └── taskController.mjs
│   └── routes/
│       └── taskRoutes.mjs
│
└── README.md
```

## API Endpoints

Base URL:

```text
https://task-manager-backend-4e61.onrender.com/api/tasks
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/sabari-555/Task-Manager.git
```

### 2. Navigate to the backend

```bash
cd Task_Manager/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend directory.

```env
PORT=5000

DB_HOST=your_database_host
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_PORT=4000
DB_SSL_CA=your_CA_certificate_content

FRONTEND_URL=http://localhost:5500
```

Replace the example values with your actual database credentials and CA certificate.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Start the backend

```bash
npm run start-dev
```

The backend will run at:

```text
http://localhost:5000
```

### 6. Run the frontend

Open `frontend/index.html` using VS Code Live Server.

Make sure the frontend API URL points to your local backend when developing locally.

## Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** TiDB Cloud

The frontend communicates with the backend through RESTful API requests, while the backend connects securely to the cloud database using SSL.

## Future Improvements

- User registration and login.
- JWT-based authentication.
- User-specific task management.
- User profile and settings.
- Calendar integration.
- Task reminders and notifications.

## Screenshots
<img src="./screenshots/task-manager-frontend-s1.png" alt="screenshot1" width="400">
<img src="./screenshots/task-manager-frontend-s2.png" alt="screenshot2" width="400">

## Author

**Sabari Raja S**

- GitHub: [GitHub Profile](https://github.com/sabari-555)
- LinkedIn: [LinkedIn Profile](https://linkedin.com/in/sabari-sr/)

---

*This project was developed as a hands-on learning project to understand full-stack web development, REST API integration, database management, and cloud deployment.*