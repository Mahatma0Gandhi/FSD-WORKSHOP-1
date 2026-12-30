# Experiment 12: Student Management System Using MERN, Docker and Render *(Value Added)*

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Build a full-stack Student Management System using React (Vite), Express, and MongoDB, containerize it with Docker, and deploy it on Render.

## Structure
```
Experiment-12-MERN-Student-System/
|-- backend/
|   |-- models/Student.js
|   |-- server.js
|   |-- package.json
|   |-- .env.example
|   |-- .dockerignore
|   `-- Dockerfile
`-- frontend/
    |-- src/
    |   |-- services/studentService.js
    |   |-- App.jsx
    |   |-- index.css
    |   `-- main.jsx
    |-- index.html
    |-- vite.config.js
    |-- package.json
    `-- .env.example
```

## Steps to Run Locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env   # Set MONGODB_URI and CLIENT_ORIGIN
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env   # Set VITE_API_BASE_URL=http://localhost:5000
npm run dev
```

### 3. Deployment on Render
- **Backend (Web Service / Docker):** Set `MONGODB_URI`, `CLIENT_ORIGIN` (frontend URL), and `PORT`.
- **Frontend (Static Site):** Build command `npm run build`, publish directory `dist`, and set `VITE_API_BASE_URL` to the deployed backend URL before building.

*(Never put database credentials or secrets in `VITE_` variables.)*

## Result
The full-stack MERN Student Management System supports adding, viewing, and deleting student records persisted in MongoDB.
