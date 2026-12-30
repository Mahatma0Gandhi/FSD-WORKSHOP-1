# Experiment 09: Developing a REST API Using Express and MongoDB

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Create a REST API using Express and MongoDB (Mongoose) with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/students` | Create a new student (`201 Created`) |
| `GET` | `/students` | Fetch all students (`200 OK`) |
| `PUT` | `/students/:id` | Update a student by `_id` (`200 OK`) |
| `DELETE` | `/students/:id` | Delete a student by `_id` (`200 OK`) |

## Steps to Run
1. Open a terminal in `Experiment-09-REST-API/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and configure `MONGODB_URI` (do **not** commit `.env`).
4. Start the server:
   ```bash
   npm start
   ```
5. Test with Postman:
   - `POST http://localhost:3000/students` with `{ "rollNo": "CSE201", "name": "Anaya", "age": 20, "branch": "CSE" }`
   - `GET http://localhost:3000/students`
   - `PUT http://localhost:3000/students/<_id>` with `{ "age": 21 }`
   - `DELETE http://localhost:3000/students/<_id>`

## Result
The Express + MongoDB REST API connected successfully via Mongoose and all CRUD endpoints responded with appropriate status codes and JSON payloads.
