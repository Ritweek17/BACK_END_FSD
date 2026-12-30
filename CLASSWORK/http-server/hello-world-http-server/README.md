# Hello World HTTP Server (Experiment 3)

## Objective
Build a minimal native Node.js HTTP server using `http.createServer()` returning a `Hello World` response with explicit HTTP headers and status codes.

## Technologies
- Node.js (built-in `http` module; no external dependencies)

## File Structure
- `server.js` — Native HTTP server handling `GET /` (`200`), unsupported methods (`405`), and unknown routes (`404`)
- `package.json` — Package metadata and `start` script

## Installation
No external dependencies required.

## Execution
```bash
npm start
```
Default port: `3001` (override with `PORT=4000 npm start`).

## Expected Output
`curl -i http://localhost:3001/` returns:
- Status: `HTTP/1.1 200 OK`
- Headers: `Content-Type: text/plain; charset=utf-8`, `X-Experiment: FSD-Workshop-I-Exp-3`, `X-Powered-By: Node.js http.createServer`
- Body: `Hello World`
