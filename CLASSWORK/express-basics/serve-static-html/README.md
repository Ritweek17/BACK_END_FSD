# Express Static HTML Server (Experiment 6)

## Objective
Serve separate HTML files for `/`, `/about`, and `/contact` routes using Express.js and the Node.js `fs` module, with a `404` fallback for unknown routes.

## Technologies
- Node.js (ES Modules)
- Express.js v5
- Built-in `fs`, `path`, and `url` modules

## File Structure
- `server.js` — Express server reading HTML files via `fs.readFile()`
- `pages/index.html` — Home page (`/`)
- `pages/about.html` — About page (`/about`)
- `pages/contact.html` — Contact page (`/contact`)
- `package.json` — Dependencies and start script

## Installation
```bash
npm install
```

## Execution
```bash
npm start
```
Default port: `3000` (override with `PORT=4000 npm start`).

## Expected Output
- `GET http://localhost:3000/` → `200 OK` (`text/html`), serves `pages/index.html`
- `GET http://localhost:3000/about` → `200 OK` (`text/html`), serves `pages/about.html`
- `GET http://localhost:3000/contact` → `200 OK` (`text/html`), serves `pages/contact.html`
- `GET http://localhost:3000/unknown` → `404 Not Found` (`text/html`)
