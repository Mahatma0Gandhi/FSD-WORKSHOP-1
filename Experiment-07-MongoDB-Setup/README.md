# Experiment 07: MongoDB Database and Collection Setup

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
Install or access MongoDB locally (or via MongoDB Atlas) and create a database named `studentDB` with a collection named `students`.

## Steps to Run
1. Start your local MongoDB service (or connect to MongoDB Atlas using your connection string in `mongosh`).
2. Open `mongosh` and run:
   ```javascript
   use studentDB
   db.createCollection("students")
   db.students.insertOne({
     rollNo: "CSE001",
     name: "Aarav Sharma",
     age: 20,
     branch: "CSE"
   })
   db.students.find()
   show dbs
   show collections
   ```
   *(Or run `mongosh --file setup.mongodb.js`.)*

## Result
Database `studentDB` and collection `students` were created, a sample student document was inserted, and the record was verified with `find()`.
