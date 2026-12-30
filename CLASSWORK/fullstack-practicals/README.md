# Student Management System (MERN Stack Project)

Full-stack Student Management System built with **MongoDB, Express.js, React (Vite), and Node.js**, fulfilling:

- **FSD Workshop-I Experiment 9:** Express + MongoDB REST API
- **FSD Workshop-I Experiment 11:** Dockerized Node.js + MongoDB application
- **FSD Workshop-I Experiment 12:** Full-stack Student Management System with Docker and Render deployment configuration
- **MERN Assignment 1:** Student Registration Form (Express, MongoDB, Mongoose)
- **MERN Assignment 2:** Complete RESTful CRUD API (`POST`, `GET`, `GET/:id`, `PUT/:id`, `DELETE/:id`)
- **MERN Assignment 5:** Final MERN Stack Project (deployment-ready configuration & documentation)

*(Other practical subfolders preserved inside this directory: `basic-module/`, `product-api-react/`, and `fsd-notes-portal/`.)*

## Features

- Register new students (`name`, `rollno`, `course`) persisted in MongoDB via Mongoose
- View all students in a responsive live records table
- Edit and update existing student records with inline form population
- Delete student records with confirmation prompt
- Client-side and server-side input validation and MongoDB `ObjectId` verification
- Configurable CORS (`CLIENT_ORIGIN`, supporting comma-separated origins)
- Graceful shutdown (`SIGTERM`/`SIGINT`) and optional `HOST` binding for containers/cloud
- Docker Compose setup (MongoDB + Backend + Nginx-served React frontend)
- Render Blueprint (`render.yaml`) for one-click cloud deployment

## Live URLs (Placeholders)

- **Frontend (Render Static Site):** `https://<your-frontend-service>.onrender.com`
- **Backend API (Render Web Service):** `https://<your-backend-service>.onrender.com`
- **Database (MongoDB Atlas):** Configured via `MONGO_URI` environment variable

## Screenshots (Placeholders)

Add screenshots under a `docs/screenshots/` folder after capturing your live/local UI:

- `![Student Registration Form](docs/screenshots/registration-form.png)` — Registration and edit form
- `![Student Records Table](docs/screenshots/student-records.png)` — Live MongoDB student table
- `![API Test Results](docs/screenshots/api-testing.png)` — Postman / Thunder Client / curl CRUD responses

## API Documentation

Base URL (local): `http://localhost:5000` (or `http://localhost:5005` via Docker Compose)

| Method | Endpoint | Description | Request Body | Success Status |
|--------|----------|-------------|--------------|----------------|
| GET | `/` | Health check & endpoint list | — | `200 OK` |
| POST | `/students` | Create a new student | `{ "name", "rollno", "course" }` | `201 Created` |
| GET | `/students` | Retrieve all students | — | `200 OK` |
| GET | `/students/:id` | Retrieve a single student by ID | — | `200 OK` |
| PUT | `/students/:id` | Update a student by ID | `{ "name", "rollno", "course" }` | `200 OK` |
| DELETE | `/students/:id` | Delete a student by ID | — | `200 OK` |

### Sample Request

```bash
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","rollno":"23CSE101","course":"B.Tech CSE"}'
```

## Local Installation & Running

### 1. Prerequisites
- Node.js `>= 20.19.0` (Node 22 LTS recommended)
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)

### 2. Backend Setup

```bash
cd CLASSWORK/fullstack-practicals
cp .env.example .env
# Edit .env if using a different PORT, MONGO_URI, or CLIENT_ORIGIN
npm install
npm start
```

### 3. Frontend Setup

In a second terminal:

```bash
cd CLASSWORK/fullstack-practicals/frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

## Docker Setup (Experiments 11 & 12)

### Option A: Full Stack with Docker Compose

From `CLASSWORK/fullstack-practicals/`:

```bash
docker compose up --build
```

Services:
- **MongoDB:** `localhost:27017` (persisted via `mongo_data` volume)
- **Backend API:** `http://localhost:5005` (override host port with `BACKEND_HOST_PORT`)
- **Frontend UI (Nginx):** `http://localhost:8080` (override host port with `FRONTEND_HOST_PORT`)

Stop and remove containers:

```bash
docker compose down
```

### Option B: Standalone Backend Docker Image (Experiment 11)

```bash
cd CLASSWORK/fullstack-practicals
docker build -t student-management-api .
docker run --rm -p 5005:5000 \
  -e MONGO_URI="mongodb://host.docker.internal:27017/college" \
  student-management-api
```

*(Ensure MongoDB is running and reachable from the container; on Linux add `--add-host=host.docker.internal:host-gateway` or run MongoDB in the same Docker network.)*

## Deployment to Render (Experiment 12 & MERN Assignment 5)

A Render Blueprint is provided in [`render.yaml`](render.yaml).

1. Push the repository to GitHub (manually, after reviewing changes).
2. Create a free MongoDB Atlas cluster and copy its connection string (`mongodb+srv://...`).
3. In Render Dashboard, choose **New + -> Blueprint** and select this repository, referencing `CLASSWORK/fullstack-practicals/render.yaml` (or configure two services manually using the `rootDir` values in `render.yaml`).
4. Set the secret/environment variables prompted by Render:
   - **Backend (`fsd-student-management-api`):**
     - `MONGO_URI`: your MongoDB Atlas URI
     - `CLIENT_ORIGIN`: your deployed frontend URL (after the static site is created)
     - `HOST`: `0.0.0.0` (preconfigured)
   - **Frontend (`fsd-student-management-ui`):**
     - `VITE_API_URL`: your deployed backend URL (e.g. `https://fsd-student-management-api.onrender.com`)
5. Redeploy the frontend if you update `VITE_API_URL` (Vite embeds it at build time).

## Environment Variables

### Backend (`.env.example`)
| Variable | Default | Purpose |
|----------|---------|---------|
| `PORT` | `5000` | HTTP server port |
| `HOST` | loopback (`127.0.0.1` + `::1`) | Optional bind host (set `0.0.0.0` in Docker/Render) |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/college` | MongoDB connection string |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed CORS origin(s), comma-separated |

### Frontend (`frontend/.env.example`)
| Variable | Default | Purpose |
|----------|---------|---------|
| `VITE_API_URL` | `http://localhost:5000` | Base URL of the Express backend |
