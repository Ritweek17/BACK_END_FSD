# Native Node.js HTTP CRUD Server (Experiment 5)

## Objective
Implement `GET`, `POST`, `PUT`, and `DELETE` HTTP routes using only Node.js's built-in `http` module (no Express), with manual routing, streaming JSON body parsing, validation, and proper status codes.

## Technologies
- Node.js (built-in `http` module; no external dependencies)

## File Structure
- `server.js` — Pure Node.js HTTP CRUD server backed by an in-memory `students` array
- `package.json` — Package metadata and `start` script

## Installation
No external dependencies required.

## Execution
```bash
npm start
```
Default port: `4006` (override with `PORT=5005 npm start`).

## Endpoints & Expected Output
| Method | Path | Status & Response |
|--------|------|-------------------|
| GET | `/` | `200 OK` — Server info & endpoint list |
| GET | `/students` | `200 OK` — JSON array of students |
| GET | `/students/:id` | `200 OK` — Single student (`404` if missing) |
| POST | `/students` | `201 Created` — Created student (`400` if invalid) |
| PUT | `/students/:id` | `200 OK` — Updated student (`404` if missing) |
| DELETE | `/students/:id` | `200 OK` — Deleted student (`404` if missing) |

## Example `curl` Commands
```bash
curl http://localhost:4006/students

curl -X POST http://localhost:4006/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Karan Singh","age":22,"course":"CSE"}'

curl -X PUT http://localhost:4006/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","age":21,"course":"CSE"}'

curl -X DELETE http://localhost:4006/students/2
```
