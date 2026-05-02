# Student Portal — Full Stack (React + Flask)

A full-stack web application for managing student records, courses, and attendance tracking. Built with a React.js frontend consuming a Python Flask REST API backend, connected to a SQLite database.

## Features
- **Dashboard** — at-a-glance stats: total students, courses, average CGPA
- **Students** — add, view, and delete student records via REST API
- **Courses** — view all courses with faculty and credit information
- **Attendance** — mark and track attendance per student per course with % progress bars

## Tech Stack
| Layer     | Technology                      |
|-----------|---------------------------------|
| Frontend  | React.js, React Router v6, CSS  |
| Backend   | Python Flask, Flask-CORS        |
| Database  | SQLite (via Python sqlite3)     |
| API Style | RESTful JSON API                |

## Architecture
```
React Frontend (port 3000)
        │
        │  HTTP / REST API (JSON)
        ▼
Flask Backend (port 5000)
        │
        │  SQL queries
        ▼
     SQLite DB
```

## Project Structure
```
student-portal-fullstack/
├── backend/
│   ├── app.py           # Flask REST API (Students, Courses, Attendance)
│   └── requirements.txt
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js           # Root component + Router + Navbar
│   │   ├── api.js           # Centralised fetch helper
│   │   ├── components/
│   │   │   └── Card.js      # Reusable card component
│   │   └── pages/
│   │       ├── Dashboard.js
│   │       ├── Students.js
│   │       ├── Courses.js
│   │       └── Attendance.js
│   └── package.json
└── README.md
```

## Setup & Run

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
# API running at http://localhost:5000
```

### Frontend (in a new terminal)
```bash
cd frontend
npm install
npm start
# App running at http://localhost:3000
```

## API Endpoints
| Method | Endpoint                     | Description              |
|--------|------------------------------|--------------------------|
| GET    | /api/students                | Get all students         |
| POST   | /api/students                | Add a new student        |
| DELETE | /api/students/:id            | Delete a student         |
| GET    | /api/courses                 | Get all courses          |
| POST   | /api/attendance              | Mark attendance          |
| GET    | /api/attendance/stats/:id    | Get attendance stats     |
| GET    | /api/health                  | API health check         |

## Skills Demonstrated
- Full-stack application architecture (React + REST API + Database)
- React Hooks (useState, useEffect), React Router v6
- RESTful API design with Flask
- Object-Oriented Python backend structure
- SQLite database design with relational schema
- CORS handling, JSON data exchange
- Component-based frontend design

---
*Built by Parth Tripathi — [LinkedIn](https://linkedin.com/in/iamparthtripathi)*
