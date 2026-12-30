# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in Node.js using the built-in `http` module with in-memory CRUD storage.

## Steps to Run
1. Open a terminal in `Experiment-05-CRUD-Routes/`.
2. Start the server:
   ```bash
   node server.js
   ```
3. Test all endpoints in Postman (for POST/PUT use **Body → raw → JSON**):
   - `GET http://localhost:3000/students` → `200 OK`
   - `POST http://localhost:3000/students` with `{ "name": "Diya", "age": 21 }` → `201 Created`
   - `PUT http://localhost:3000/students/<id>` with `{ "name": "Diya Sharma", "age": 22 }` → `200 OK`
   - `DELETE http://localhost:3000/students/<id>` → `200 OK`

*(Note: In-memory records reset when the server restarts.)*

## Result
All four CRUD routes (`GET`, `POST`, `PUT`, `DELETE`) were implemented using Node.js's built-in `http` module and verified with proper HTTP status codes.
