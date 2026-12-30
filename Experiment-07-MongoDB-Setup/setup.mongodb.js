// Run inside mongosh:
//   mongosh < setup.mongodb.js
// Or copy and execute commands line-by-line in the mongosh shell.

use("studentDB");

db.createCollection("students");

db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE",
});

print("=== Databases ===");
printjson(db.adminCommand({ listDatabases: 1 }));

print("=== Collections in studentDB ===");
printjson(db.getCollectionNames());

print("=== Documents in students ===");
printjson(db.students.find().toArray());
