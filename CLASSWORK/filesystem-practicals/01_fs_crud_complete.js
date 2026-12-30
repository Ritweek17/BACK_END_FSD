// 01_fs_crud_complete.js
// Experiment 2: Complete File CRUD using Node.js `fs.promises` module.
// Runs Create -> Read -> Update -> Read -> Delete end-to-end on a temporary demo file
// so the repository stays clean after execution.
// (Existing `crud-file-ops.js`, `fileManager.js`, and `student.txt` are preserved untouched.)

const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "demo_student.txt");

// 1. CREATE: Write initial content to a new file
async function createFile() {
  const initialContent = "Name: Aarav Sharma\nCourse: B.Tech CSE\nSemester: 5\n";
  await fs.writeFile(filePath, initialContent, "utf8");
  console.log("[CREATE] File created at:", filePath);
}

// 2. READ: Read and display the current file contents
async function readFile(stepLabel = "READ") {
  const content = await fs.readFile(filePath, "utf8");
  console.log(`\n[${stepLabel}] File content:\n---\n${content}---`);
}

// 3. UPDATE: Append additional information to the existing file
async function updateFile() {
  const extraContent = "College: ABES Engineering College\nCity: Ghaziabad\n";
  await fs.appendFile(filePath, extraContent, "utf8");
  console.log("\n[UPDATE] Appended new lines to file.");
}

// 4. DELETE: Remove the file from disk
async function deleteFile() {
  await fs.unlink(filePath);
  console.log("\n[DELETE] File deleted successfully.");
}

async function runCrudLifecycle() {
  console.log("=== Experiment 2: Node.js fs CRUD Demo ===");
  try {
    await createFile();
    await readFile("READ 1");
    await updateFile();
    await readFile("READ 2");
    await deleteFile();

    // Verify deletion produces expected ENOENT error
    try {
      await fs.access(filePath);
    } catch (err) {
      if (err.code === "ENOENT") {
        console.log("[VERIFY] Confirmed file no longer exists on disk.");
      } else {
        throw err;
      }
    }

    console.log("\n=== CRUD Lifecycle Completed ===");
  } catch (error) {
    console.error("[ERROR] File CRUD failed:", error.message);
    process.exitCode = 1;
  }
}

runCrudLifecycle();
