# FSD Notes Portal (MERN Assignment 4)

## Objective
Build a React + Express application that allows users to search FSD study notes by filename, preview PDFs in the browser, and download PDF files securely.

*(The existing [`../basic-module/`](../basic-module/) generic file/resume viewer is preserved untouched.)*

## Technologies
- **Backend:** Node.js, Express.js v5, CORS, built-in `fs` & `path`
- **Frontend:** React 19, Vite 8

## File Structure
- `backend/server.js` — Express API (`GET /api/notes`, `GET /api/notes/search?q=`, `GET /api/notes/download/:filename`, `GET /notes/:filename`)
- `backend/notes/` — 6 sample FSD PDF note files
- `backend/.env.example` — `PORT` and `CLIENT_ORIGIN` defaults
- `frontend/src/App.jsx` — Debounced filename search, Preview and Download PDF UI
- `frontend/vite.config.js` — Proxies `/api` and `/notes` to backend port `5002`
- `frontend/.env.example` — Optional `VITE_API_URL` override

## Installation
```bash
cd backend && npm install
cd ../frontend && npm install
```

## Execution
Terminal 1 (backend, `http://localhost:5002`):
```bash
cd backend && npm start
```
Terminal 2 (frontend, `http://localhost:5174`):
```bash
cd frontend && npm run dev
```

## Expected Output
- Displays all 6 FSD PDF notes with file size and last-updated date
- Typing e.g. `mongodb` filters results to `04_MongoDB_and_Mongoose_CRUD.pdf`
- **Preview** opens the PDF inline (`Content-Type: application/pdf`)
- **Download PDF** downloads the file (`Content-Disposition: attachment`)
- Path traversal requests (e.g. `../server.js`) are rejected with `400` or `404`
