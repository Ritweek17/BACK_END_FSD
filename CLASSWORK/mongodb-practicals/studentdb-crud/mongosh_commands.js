// mongosh_commands.js
// Experiments 7 & 8: MongoDB Shell script for database `studentDB` and collection `students`.
// Run directly with: mongosh < mongosh_commands.js
// Or execute: mongosh --file mongosh_commands.js

// Experiment 7: Switch to (or create) database `studentDB` and collection `students`
const studentDB = db.getSiblingDB("studentDB");

if (!studentDB.getCollectionNames().includes("students")) {
  studentDB.createCollection("students");
  print("Created collection: studentDB.students");
} else {
  print("Collection studentDB.students already exists");
}

// Clear previous demo records only when re-running this lab script (comment out to preserve data)
studentDB.students.deleteMany({});

// Experiment 8.1: Insert five student records
const insertResult = studentDB.students.insertMany([
  { _id: 1, name: "Aarav Sharma", age: 19, course: "CSE", city: "Delhi" },
  { _id: 2, name: "Riya Verma", age: 21, course: "IT", city: "Noida" },
  { _id: 3, name: "Karan Singh", age: 22, course: "CSE", city: "Ghaziabad" },
  { _id: 4, name: "Sneha Gupta", age: 20, course: "ECE", city: "Delhi" },
  { _id: 5, name: "Rahul Mishra", age: 23, course: "ME", city: "Lucknow" },
]);
print("\n--- Inserted 5 students ---");
printjson(insertResult);

// Experiment 8.2: Find students older than 20
print("\n--- Students with age > 20 ---");
printjson(studentDB.students.find({ age: { $gt: 20 } }).toArray());

// Experiment 8.3: Update a student's age using $set
const updateResult = studentDB.students.updateOne(
  { _id: 1 },
  { $set: { age: 21 } }
);
print("\n--- Updated student _id: 1 age to 21 using $set ---");
printjson(updateResult);
printjson(studentDB.students.findOne({ _id: 1 }));

// Experiment 8.4: Delete one student
const deleteResult = studentDB.students.deleteOne({ _id: 4 });
print("\n--- Deleted student _id: 4 ---");
printjson(deleteResult);

// Final collection verification
print("\n--- Final students collection ---");
printjson(studentDB.students.find().toArray());
print("Total students remaining:", studentDB.students.countDocuments());
print("Students older than 20:", studentDB.students.countDocuments({ age: { $gt: 20 } }));
