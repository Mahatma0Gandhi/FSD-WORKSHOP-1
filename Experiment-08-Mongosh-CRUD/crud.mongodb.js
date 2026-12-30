// Run inside mongosh:
//   mongosh --file crud.mongodb.js

use("studentDB");

// Reset collection if re-running cleanly (optional)
// db.students.deleteMany({});

// 1. Insert five student records
print("=== Insert Five Students ===");
printjson(
  db.students.insertMany([
    { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
    { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
    { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
    { rollNo: "CSE104", name: "Meera", age: 20, branch: "ELCE" },
    { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
  ])
);

// 2. Display all student records
print("=== All Students ===");
printjson(db.students.find().toArray());

// 3. Find students older than 20
print("=== Students Older Than 20 ===");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 4. Update a student's age using $set
print("=== Update Diya's Age to 22 ===");
printjson(
  db.students.updateOne(
    { rollNo: "CSE102" },
    { $set: { age: 22 } }
  )
);
printjson(db.students.findOne({ rollNo: "CSE102" }));

// 5. Delete one student
print("=== Delete One Student (CSE104) ===");
printjson(db.students.deleteOne({ rollNo: "CSE104" }));

// 6. Verify remaining records
print("=== Remaining Students ===");
printjson(db.students.find().toArray());
