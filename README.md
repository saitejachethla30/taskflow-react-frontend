
# TaskFlow – Task Management Application

A responsive task management application built with React.js and Django REST Framework. TaskFlow allows users to securely register, log in, create tasks, view task details, update task information, and delete tasks.

## Project Overview

TaskFlow is a full-stack web application designed to help users organize and manage their daily activities through a simple and user-friendly interface.

The application uses JWT authentication to protect user accounts and task operations. React communicates with the Django REST API to perform CRUD operations.

## Features

- User Registration
- User Login and JWT Authentication
- Responsive Dashboard
- Create New Tasks
- View Individual Task Details
- Edit Existing Tasks
- Delete Tasks
- Task Status Management
- Pending and Completed Task Statistics
- API Integration
- Loading and Error Handling
- Client-side Form Validation
- Mobile-responsive Interface

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Axios
- Vite

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT Authentication
- SQLite Database

## Application Pages

| Page | Description |
|---|---|
| Register | Create a new user account |
| Login | Authenticate users |
| Dashboard | View tasks and task statistics |
| Create Task | Add a new task |
| View Task | Display individual task details |
| Edit Task | Update task information |

## Project Structure

```text
task-frontend-temp/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── CreateTask.jsx
│   │   ├── ViewTask.jsx
│   │   └── EditTask.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/saitejachethla30/taskflow-react-frontend.git
```

### 2. Navigate to the Project

```bash
cd taskflow-react-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Django Backend

Start the Django REST API server in a separate terminal:

```bash
python manage.py runserver 8000
```

The backend should be available at:

```text
http://127.0.0.1:8000/
```

### 5. Start the React Frontend

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173/
```

Note: The frontend uses a Vite development proxy to communicate with the Django API. The backend must be running for authentication and task operations to work.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/register/ | Register a user |
| POST | /api/login/ | User authentication |
| POST | /api/token/refresh/ | Refresh JWT token |
| GET | /api/tasks/ | Retrieve tasks |
| POST | /api/tasks/ | Create a task |
| GET | /api/tasks/{id}/ | Retrieve task details |
| PUT | /api/tasks/{id}/ | Update a task |
| DELETE | /api/tasks/{id}/ | Delete a task |

Protected task endpoints require JWT authentication.

## Task Status

- Pending
- Completed

## Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Future Enhancements

- Task search and filtering
- Task priority management
- Due dates and reminders
- Advanced analytics dashboard
- Cloud deployment
- Improved UI animations

## Author

**Chethla Sai Teja**

Computer Science and Artificial Intelligence Engineering Student

GitHub: https://github.com/saitejachethla30

## Project Repository

https://github.com/saitejachethla30/taskflow-react-frontend

---

Developed as a full-stack task management project using React.js and Django REST Framework.
