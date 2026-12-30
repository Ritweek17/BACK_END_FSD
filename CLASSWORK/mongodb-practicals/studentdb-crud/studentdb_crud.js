// studentdb_crud.js
// Experiments 7 & 8: Runnable Node.js script using the official `mongodb` driver.
// Demonstrates:
//   - Exp 7: Database `studentDB` and collection `students`
//   - Exp 8: Insert 5 student records, find age > 20, update age with $set, delete 1 student

const { MongoClient } = require("mongodb");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "studentDB";
const COLLECTION_NAME = "students";

const sampleStudents = [
  { rollNo: "23CSE101", name: "Aarav Sharma", age: 19, course: "CSE", city: "Delhi" },
  { rollNo: "23IT102", name: "Riya Verma", age: 21, course: "IT", city: "Noida" },
  { rollNo: "23CSE103", name: "Karan Singh", age: 22, course: "CSE", city: "Ghaziabad" },
  { rollNo: "23ECE104", name: "Sneha Gupta", age: 20, course: "ECE", city: "Delhi" },
  { rollNo: "23ME105", name: "Rahul Mishra", age: 23, course: "ME", city: "Lucknow" },
];

async function run() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log(`Connected to MongoDB at ${MONGO_URI}`);

    // Experiment 7: Select database `studentDB` and create collection `students`
    const db = client.db(DB_NAME);
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();
    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection "${DB_NAME}.${COLLECTION_NAME}"`);
    } else {
      console.log(`Collection "${DB_NAME}.${COLLECTION_NAME}" already exists`);
    }

    const students = db.collection(COLLECTION_NAME);

    // Reset only the sample roll numbers so repeated runs stay idempotent
    const sampleRollNos = sampleStudents.map((s) => s.rollNo);
    await students.deleteMany({ rollNo: { $in: sampleRollNos } });

    // Experiment 8.1: Insert 5 student records
    const insertResult = await students.insertMany(sampleStudents);
    console.log(`\n[INSERT] Inserted ${insertResult.insertedCount} student records.`);

    // Experiment 8.2: Find students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log(`\n[FIND] Students with age > 20 (${olderThan20.length} found):`);
    console.table(olderThan20.map(({ rollNo, name, age, course }) => ({ rollNo, name, age, course })));

    // Experiment 8.3: Update age using $set
    const updateResult = await students.updateOne(
      { rollNo: "23CSE101" },
      { $set: { age: 21 } }
    );
    console.log(
      `\n[UPDATE] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`
    );
    const updatedStudent = await students.findOne({ rollNo: "23CSE101" });
    console.log("Updated record:", updatedStudent);

    // Experiment 8.4: Delete one student
    const deleteResult = await students.deleteOne({ rollNo: "23ECE104" });
    console.log(`\n[DELETE] Deleted count: ${deleteResult.deletedCount} (rollNo: 23ECE104)`);

    // Final summary
    const remaining = await students.find({ rollNo: { $in: sampleRollNos } }).toArray();
    console.log(`\n[SUMMARY] Remaining lab records (${remaining.length}):`);
    console.table(remaining.map(({ rollNo, name, age, course }) => ({ rollNo, name, age, course })));
  } catch (err) {
    console.error("MongoDB practical error:", err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log("\nMongoDB connection closed.");
  }
}

run();
