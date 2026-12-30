// server.js
// Experiment 3: Native Node.js HTTP Server returning "Hello World"
// Uses the built-in `http` module (no Express) with explicit headers and status codes.

const http = require("http");

const PORT = Number(process.env.PORT) || 3001;

const server = http.createServer((req, res) => {
  // Log incoming request method and URL
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  // Only handle GET / for the Hello World response
  if (req.url === "/" && req.method === "GET") {
    const body = "Hello World\n";
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Length": Buffer.byteLength(body),
      "X-Experiment": "FSD-Workshop-I-Exp-3",
      "X-Powered-By": "Node.js http.createServer",
    });
    res.end(body);
    return;
  }

  // Handle unsupported methods on /
  if (req.url === "/" && req.method !== "GET") {
    const body = "Method Not Allowed\n";
    res.writeHead(405, {
      "Content-Type": "text/plain; charset=utf-8",
      "Allow": "GET",
      "Content-Length": Buffer.byteLength(body),
    });
    res.end(body);
    return;
  }

  // Fallback 404 for any other route
  const body = "404 Not Found\n";
  res.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
});

server.listen(PORT, () => {
  console.log(`Hello World HTTP server running at http://localhost:${PORT}/`);
});

server.on("error", (err) => {
  console.error("Server error:", err.message);
  process.exit(1);
});
