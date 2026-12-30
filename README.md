# Backend FSD Coursework

This repository contains the backend coursework, assignments, and practical implementations for the Full Stack Development (FSD) course.

## Repository Structure

- **/ASSIGNMENT/**: Contains the official, protected assignment submissions.
  - `node_test_Assignnment1`
  - `productrestapi_Assignment2`
  - `portfolio_Assignment3`
  - `Assignment4`
  - `experiment_7_8_mongodb_results.txt` *(sample `mongosh` output transcript)*

- **/CLASSWORK/**: Contains topic-wise class practicals and exercises logically grouped.
  - `nodejs-fundamentals/`: ES6 features, variables, functions, arrays, and CLI input.
    - `events-and-event-loop/`: Custom `EventEmitter` (`greet`/`exit`), DOM-like event handling, and event loop visualization (`process.nextTick`, `Promise`, `setTimeout`, `setImmediate`).
  - `modules-and-imports/`: CommonJS modules, exports, and local imports.
  - `async-javascript/`: Callbacks, Promises, and async/await examples.
  - `filesystem-practicals/`: File I/O operations and complete CRUD with `fs.promises`.
  - `http-server/`: Native Node.js HTTP servers (`hello-world-http-server`, `native-html-server`, `json-api-server`, `crud-http-server`) plus `basic-http-server` (Express intro).
  - `express-basics/`: Introduction to Express routing and serving separate HTML files via `fs` (`serve-static-html`).
  - `graphql-demo/`: GraphQL API built with Express and `express-graphql` (queries + `addStudent` mutation + GraphiQL).
  - `mongodb-practicals/`: MongoDB `studentDB.students` creation and CRUD scripts (`studentdb-crud` for `mongosh` and Node.js).
  - `rest-api/`: Express REST API implementations (`product-api`).
  - `fullstack-practicals/`: Full-stack applications integrating Express backends with React frontends.
    - Root (`server.js` + `frontend/`): **Student Management System** (MERN + Mongoose + Docker + Render Blueprint).
    - `basic-module/`: Existing dynamic file/resume search viewer.
    - `product-api-react/`: Existing product API React classwork.
    - `fsd-notes-portal/`: **FSD Notes Portal** (React frontend + Express backend to search and download PDF notes).

## Experiment-wise Index (FSD Workshop-I)

| Experiment | Topic | Location | Status |
|------------|-------|----------|--------|
| Exp 1 | Custom EventEmitter (`greet`, `exit`), DOM-like events, event loop visualization | [`CLASSWORK/nodejs-fundamentals/events-and-event-loop/`](CLASSWORK/nodejs-fundamentals/events-and-event-loop/) | Complete |
| Exp 2 | File CRUD using Node.js `fs` module | [`CLASSWORK/filesystem-practicals/01_fs_crud_complete.js`](CLASSWORK/filesystem-practicals/01_fs_crud_complete.js) *(also see [`filesystem-practicals/README.md`](CLASSWORK/filesystem-practicals/README.md))* | Complete |
| Exp 3 | HTTP server using `http.createServer()` returning Hello World with headers & status | [`CLASSWORK/http-server/hello-world-http-server/`](CLASSWORK/http-server/hello-world-http-server/) *(also see `native-html-server/`, `json-api-server/`)* | Complete |
| Exp 4 | Basic GraphQL API using Express and `express-graphql` | [`CLASSWORK/graphql-demo/`](CLASSWORK/graphql-demo/) | Complete |
| Exp 5 | GET, POST, PUT, and DELETE routes using native Node.js `http` | [`CLASSWORK/http-server/crud-http-server/`](CLASSWORK/http-server/crud-http-server/) | Complete |
| Exp 6 | Express server serving separate HTML files (`/`, `/about`, `/contact`) via `fs` | [`CLASSWORK/express-basics/serve-static-html/`](CLASSWORK/express-basics/serve-static-html/) | Complete |
| Exp 7 | MongoDB database `studentDB` and collection `students` | [`CLASSWORK/mongodb-practicals/studentdb-crud/`](CLASSWORK/mongodb-practicals/studentdb-crud/) *(sample transcript in [`ASSIGNMENT/experiment_7_8_mongodb_results.txt`](ASSIGNMENT/experiment_7_8_mongodb_results.txt))* | Complete |
| Exp 8 | Insert 5 students, find `age > 20`, update age with `$set`, delete 1 student | [`CLASSWORK/mongodb-practicals/studentdb-crud/`](CLASSWORK/mongodb-practicals/studentdb-crud/) | Complete |
| Exp 9 | REST API using Express & MongoDB (`POST`, `GET`, `PUT/:id`, `DELETE/:id`) | [`CLASSWORK/fullstack-practicals/server.js`](CLASSWORK/fullstack-practicals/server.js) | Complete |
| Exp 10 | GitHub submission, `README.md`, `.gitignore`, clean folder structure | Repository root (`README.md`, `.gitignore`) | Complete *(see Git hygiene note below)* |
| Exp 11 | Dockerfile for Node.js and MongoDB application | [`CLASSWORK/fullstack-practicals/Dockerfile`](CLASSWORK/fullstack-practicals/Dockerfile), [`docker-compose.yml`](CLASSWORK/fullstack-practicals/docker-compose.yml) | Config Ready *(Docker daemon required to build/run)* |
| Exp 12 | Student Management System (React, Express, MongoDB), Docker & Render config | [`CLASSWORK/fullstack-practicals/`](CLASSWORK/fullstack-practicals/) ([`render.yaml`](CLASSWORK/fullstack-practicals/render.yaml), [`README.md`](CLASSWORK/fullstack-practicals/README.md)) | Config Ready *(manual Render/Atlas setup required)* |

## Additional MERN Assignments Status

| Assignment | Requirement | Location | Status |
|------------|-------------|----------|--------|
| Assignment 1 | Student Registration Form (Express, MongoDB, Mongoose) | [`CLASSWORK/fullstack-practicals/`](CLASSWORK/fullstack-practicals/) | Complete |
| Assignment 2 | RESTful API with full CRUD (`POST`, `GET`, `GET/:id`, `PUT/:id`, `DELETE/:id`) | [`CLASSWORK/fullstack-practicals/server.js`](CLASSWORK/fullstack-practicals/server.js) | Complete |
| Assignment 3 | GraphQL API (`hello`, `getStudents`, `getStudent`, `addStudent` mutation) | [`CLASSWORK/graphql-demo/server.js`](CLASSWORK/graphql-demo/server.js) | Complete |
| Assignment 4 | FSD Notes Portal (React search by filename, Express serving & PDF download) | [`CLASSWORK/fullstack-practicals/fsd-notes-portal/`](CLASSWORK/fullstack-practicals/fsd-notes-portal/) | Complete |
| Assignment 5 | Final MERN Stack Project (deployment-ready config + full README) | [`CLASSWORK/fullstack-practicals/`](CLASSWORK/fullstack-practicals/) | Complete *(screenshots & live URLs are placeholders until deployed)* |

### Related Links Between Practicals & Assignments
- **Student Management System** ([`CLASSWORK/fullstack-practicals/`](CLASSWORK/fullstack-practicals/)) satisfies Exp 9, Exp 11, Exp 12, and MERN Assignments 1, 2, and 5 without duplicating the codebase.
- **GraphQL API** ([`CLASSWORK/graphql-demo/`](CLASSWORK/graphql-demo/)) combines Exp 4 queries with MERN Assignment 3's `addStudent` mutation.
- **MongoDB `studentDB`** ([`CLASSWORK/mongodb-practicals/studentdb-crud/`](CLASSWORK/mongodb-practicals/studentdb-crud/)) provides runnable scripts corresponding to the sample transcript in [`ASSIGNMENT/experiment_7_8_mongodb_results.txt`](ASSIGNMENT/experiment_7_8_mongodb_results.txt).
- **FSD Notes Portal** ([`CLASSWORK/fullstack-practicals/fsd-notes-portal/`](CLASSWORK/fullstack-practicals/fsd-notes-portal/)) implements MERN Assignment 4 alongside the preserved generic file viewer in [`CLASSWORK/fullstack-practicals/basic-module/`](CLASSWORK/fullstack-practicals/basic-module/).
- **Official Assignments Index:** [`ASSIGNMENT/node_test_Assignnment1/`](ASSIGNMENT/node_test_Assignnment1/), [`ASSIGNMENT/productrestapi_Assignment2/`](ASSIGNMENT/productrestapi_Assignment2/) *(related classwork: [`CLASSWORK/rest-api/product-api/`](CLASSWORK/rest-api/product-api/))*, [`ASSIGNMENT/portfolio_Assignment3/`](ASSIGNMENT/portfolio_Assignment3/), [`ASSIGNMENT/Assignment4/`](ASSIGNMENT/Assignment4/).

## Technologies Used
- JavaScript (Node.js `>= 20.19.0`, Node 22 LTS recommended)
- Express.js (v4/v5 across projects)
- MongoDB & Mongoose
- GraphQL (`graphql`, `express-graphql`)
- React & Vite
- EJS (for portfolio assignment integration)
- Docker, Docker Compose, Nginx, and Render Blueprint (`render.yaml`)

## Installation & Running the Practicals

Each folder inside `CLASSWORK` is self-contained. To run a practical:

1. Navigate to the practical's directory (e.g., `cd CLASSWORK/rest-api/product-api`).
2. Install the necessary dependencies if a `package.json` exists (only needs to be done once per folder):
   ```bash
   npm install
   ```
3. Start the application (refer to the specific file name if no start script is provided):
   ```bash
   npm start
   # Or for simple scripts: node server.js
   ```
   *(Note: Some practicals like `product-api`, `fullstack-practicals`, and `fsd-notes-portal/backend` also support `npm run dev` to start with Node's native watch mode).*

### Quick Commands for Newly Added Practicals

```bash
# Experiment 1: Events & Event Loop
node CLASSWORK/nodejs-fundamentals/events-and-event-loop/01_custom_event_emitter.js
node CLASSWORK/nodejs-fundamentals/events-and-event-loop/02_dom_like_events.js
node CLASSWORK/nodejs-fundamentals/events-and-event-loop/03_event_loop_visualization.js

# Experiment 2: Complete fs CRUD lifecycle
node CLASSWORK/filesystem-practicals/01_fs_crud_complete.js

# Experiment 3: Native HTTP Hello World server (port 3001)
node CLASSWORK/http-server/hello-world-http-server/server.js

# Experiment 4 & MERN Assignment 3: GraphQL API (port 3000, GraphiQL at /graphql)
cd CLASSWORK/graphql-demo && npm install && npm start

# Experiment 5: Native HTTP CRUD server (port 4006)
node CLASSWORK/http-server/crud-http-server/server.js

# Experiment 6: Express HTML pages server (port 3000)
cd CLASSWORK/express-basics/serve-static-html && npm install && npm start

# Experiments 7 & 8: MongoDB studentDB.students
mongosh --file CLASSWORK/mongodb-practicals/studentdb-crud/mongosh_commands.js
# Or via Node.js:
cd CLASSWORK/mongodb-practicals/studentdb-crud && npm install && npm start

# MERN Assignment 4: FSD Notes Portal
cd CLASSWORK/fullstack-practicals/fsd-notes-portal/backend && npm install && npm start   # port 5002
cd CLASSWORK/fullstack-practicals/fsd-notes-portal/frontend && npm install && npm run dev # port 5174
```

## MongoDB Setup

- **Local MongoDB:** Start `mongod` so it listens on `mongodb://127.0.0.1:27017` (on macOS with Homebrew: `brew services start mongodb-community`).
- **MongoDB Atlas:** Set `MONGO_URI` in a local `.env` file (never commit `.env`) or in your deployment dashboard.
- See [`CLASSWORK/mongodb-practicals/studentdb-crud/README.md`](CLASSWORK/mongodb-practicals/studentdb-crud/README.md) for Experiments 7 & 8.

## Docker Instructions (Experiments 11 & 12)

From `CLASSWORK/fullstack-practicals/`:

```bash
# Build and start MongoDB + Express API + React (Nginx)
docker compose up --build

# Standalone backend image
docker build -t student-management-api .
docker run --rm -p 5005:5000 -e MONGO_URI="mongodb://host.docker.internal:27017/college" student-management-api
```

Full deployment details (including Render Blueprint setup) are documented in [`CLASSWORK/fullstack-practicals/README.md`](CLASSWORK/fullstack-practicals/README.md).

## Key API Endpoints

### Student Management System (`CLASSWORK/fullstack-practicals`, default `:5000`)
- `GET /` — Health check & endpoint list
- `POST /students` — Create a student (`name`, `rollno`, `course`)
- `GET /students` — List all students
- `GET /students/:id` — Get a student by MongoDB `ObjectId`
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student by ID

### Native HTTP CRUD Server (`CLASSWORK/http-server/crud-http-server`, default `:4006`)
- `GET /students`, `GET /students/:id`, `POST /students`, `PUT /students/:id`, `DELETE /students/:id`

### GraphQL API (`CLASSWORK/graphql-demo`, default `:3000/graphql`)
- Queries: `hello`, `getStudents`, `getStudent(id: Int!)`
- Mutation: `addStudent(name: String!, age: Int!)`

### FSD Notes Portal (`CLASSWORK/fullstack-practicals/fsd-notes-portal/backend`, default `:5002`)
- `GET /api/notes` — List all available PDF notes
- `GET /api/notes/search?q=<filename>` — Search PDF notes by filename
- `GET /api/notes/download/:filename` — Download a PDF note as attachment
- `GET /notes/:filename` — Preview a PDF note inline

## Environment & Git Hygiene Note

The root `.gitignore` excludes `node_modules/`, `dist/`, `dist-ssr/`, `build/`, `.env`, `.env.*` (while keeping `.env.example`), logs, and `.DS_Store`.

Historically tracked `node_modules/` directories (7 folders, 5,278 files) and three non-secret `.env` files (`PORT` / `VITE_API_URL`) have been removed from the Git index while preserving local copies on disk:
- `CLASSWORK/http-server/basic-http-server/.env` (template: `.env.example`)
- `CLASSWORK/fullstack-practicals/basic-module/backend/.env` (template: `.env.example`)
- `CLASSWORK/fullstack-practicals/basic-module/frontend/express_module/.env` (template: `.env.example`)

Do not commit `.env` files containing database URIs or credentials, or `node_modules/` / `dist/` / `build/` directories.
