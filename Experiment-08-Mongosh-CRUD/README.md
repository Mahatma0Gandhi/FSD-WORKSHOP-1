# Experiment 08: MongoDB CRUD Operations Using mongosh

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
Perform insert, find, update, and delete operations on `studentDB.students`: insert five records, find students older than 20, update a student's age using `$set`, and delete one student.

## Steps to Run
1. Ensure MongoDB is running.
2. Execute the script with `mongosh`:
   ```bash
   mongosh --file crud.mongodb.js
   ```
   Or paste each command interactively inside the `mongosh` shell.

## Result
Five student documents were inserted, filtered using `$gt: 20`, updated using `$set`, and one document was deleted leaving four records in `studentDB.students`.
