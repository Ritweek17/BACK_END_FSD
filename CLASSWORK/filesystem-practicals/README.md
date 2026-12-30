# File System Practicals (Experiment 2)

## Objective
Demonstrate asynchronous file I/O and complete file CRUD (Create, Read, Update, Delete) operations using Node.js's built-in `fs.promises` module.

## Technologies
- Node.js (built-in `fs` and `path` modules; no external dependencies)

## File Structure
- `01_fs_crud_complete.js` — Complete runnable Create → Read → Update → Read → Delete lifecycle on a temporary file (`demo_student.txt`, deleted at the end of execution)
- `crud-file-ops.js` — Earlier class exercise with CRUD helper functions (`readFile`, `updateFile`, `deleteFile` commented out)
- `fileManager.js` — JSON read/write practical with `ENOENT` error handling
- `data/users.json` — Generated JSON output from `fileManager.js`
- `student.txt` — Sample text file created by `crud-file-ops.js`

## Installation
No external dependencies required.

## Execution
```bash
node 01_fs_crud_complete.js
node fileManager.js
```

## Expected Output
`01_fs_crud_complete.js` logs `[CREATE]`, `[READ 1]`, `[UPDATE]`, `[READ 2]`, `[DELETE]`, and `[VERIFY]` confirming the temporary file was removed from disk.
