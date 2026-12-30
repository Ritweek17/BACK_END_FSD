# MongoDB `studentDB` CRUD Practical (Experiments 7 & 8)

## Objective
- **Experiment 7:** Create/select the `studentDB` database and `students` collection.
- **Experiment 8:** Insert 5 student records, query students with `age > 20`, update a student's age using `$set`, and delete one student record.

*(A historical sample `mongosh` transcript is preserved in [`../../../ASSIGNMENT/experiment_7_8_mongodb_results.txt`](../../../ASSIGNMENT/experiment_7_8_mongodb_results.txt).)*

## Technologies
- MongoDB & `mongosh`
- Node.js with the official `mongodb` driver

## File Structure
- `mongosh_commands.js` — Runnable MongoDB Shell script
- `studentdb_crud.js` — Runnable Node.js script using `MongoClient`
- `package.json` & `package-lock.json` — `mongodb` driver dependency
- `.env.example` — Sample `MONGO_URI` and `DB_NAME` variables

## Installation
Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017` (or provide `MONGO_URI`).
For the Node.js script:
```bash
npm install
```

## Execution
Option 1 — `mongosh`:
```bash
mongosh --file mongosh_commands.js
```
Option 2 — Node.js:
```bash
npm start
# Or with custom env:
MONGO_URI="mongodb://127.0.0.1:27017" DB_NAME="studentDB" npm start
```

## Expected Output
- Inserts 5 student documents into `studentDB.students`
- Queries `{ age: { $gt: 20 } }` (returns 3 students initially)
- Updates one student's age to `21` via `$set` (`matchedCount: 1, modifiedCount: 1`)
- Deletes one student via `deleteOne` (`deletedCount: 1`)
- Leaves 4 student records in `studentDB.students`
