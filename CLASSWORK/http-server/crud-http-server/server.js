// server.js
// Experiment 5: Native Node.js HTTP Server with GET, POST, PUT, and DELETE routes.
// Pure built-in `http` module (no Express) demonstrating manual routing, URL parsing,
// streaming request body parsing, input validation, and proper HTTP status codes.

const http = require("http");

const PORT = Number(process.env.PORT) || 4006;
const MAX_BODY_SIZE = 1 * 1024 * 1024; // 1 MB guard against oversized payloads

// In-memory data store for academic demonstration
let students = [
  { id: 1, name: "Aarav Sharma", age: 20, course: "CSE" },
  { id: 2, name: "Riya Verma", age: 21, course: "IT" },
];
let nextId = 3;

// Helper to send JSON responses with consistent headers
function sendJSON(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    ...extraHeaders,
  });
  res.end(body);
}

// Helper to read and parse JSON request body from the incoming stream
function readJSONBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    let totalBytes = 0;

    req.on("data", (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_SIZE) {
        const err = new Error("Payload too large");
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      raw += chunk.toString("utf8");
    });

    req.on("end", () => {
      if (!raw.trim()) {
        const err = new Error("Request body is required");
        err.statusCode = 400;
        return reject(err);
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        const err = new Error("Invalid JSON syntax");
        err.statusCode = 400;
        reject(err);
      }
    });

    req.on("error", reject);
  });
}

// Validate student payload fields
function validateStudent(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const course = typeof body?.course === "string" ? body.course.trim() : "";
  const age = Number(body?.age);

  if (!name || !course || !Number.isInteger(age) || age < 1 || age > 120) {
    return {
      error: "Valid name (string), course (string), and age (integer 1-120) are required.",
    };
  }

  return { data: { name, age, course } };
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  console.log(`[${new Date().toISOString()}] ${method} ${pathname}`);

  try {
    // Root API overview
    if (pathname === "/" && method === "GET") {
      return sendJSON(res, 200, {
        message: "Native Node.js HTTP CRUD Server (Experiment 5)",
        endpoints: [
          "GET /students",
          "GET /students/:id",
          "POST /students",
          "PUT /students/:id",
          "DELETE /students/:id",
        ],
      });
    }

    // Collection route: /students
    if (pathname === "/students") {
      if (method === "GET") {
        return sendJSON(res, 200, students);
      }

      if (method === "POST") {
        const body = await readJSONBody(req);
        const { error, data } = validateStudent(body);
        if (error) {
          return sendJSON(res, 400, { error });
        }

        const newStudent = { id: nextId++, ...data };
        students.push(newStudent);
        return sendJSON(res, 201, {
          message: "Student created successfully",
          student: newStudent,
        });
      }

      return sendJSON(
        res,
        405,
        { error: `Method ${method} not allowed on /students` },
        { Allow: "GET, POST" }
      );
    }

    // Item route: /students/:id
    const match = pathname.match(/^\/students\/(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      const index = students.findIndex((s) => s.id === id);

      if (method === "GET") {
        if (index === -1) {
          return sendJSON(res, 404, { error: `Student with ID ${id} not found` });
        }
        return sendJSON(res, 200, students[index]);
      }

      if (method === "PUT") {
        if (index === -1) {
          return sendJSON(res, 404, { error: `Student with ID ${id} not found` });
        }

        const body = await readJSONBody(req);
        const { error, data } = validateStudent(body);
        if (error) {
          return sendJSON(res, 400, { error });
        }

        students[index] = { id, ...data };
        return sendJSON(res, 200, {
          message: "Student updated successfully",
          student: students[index],
        });
      }

      if (method === "DELETE") {
        if (index === -1) {
          return sendJSON(res, 404, { error: `Student with ID ${id} not found` });
        }

        const [deleted] = students.splice(index, 1);
        return sendJSON(res, 200, {
          message: "Student deleted successfully",
          student: deleted,
        });
      }

      return sendJSON(
        res,
        405,
        { error: `Method ${method} not allowed on /students/:id` },
        { Allow: "GET, PUT, DELETE" }
      );
    }

    // Invalid route
    return sendJSON(res, 404, { error: "Route not found" });
  } catch (err) {
    const status = err.statusCode || 500;
    return sendJSON(res, status, { error: err.message || "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Native HTTP CRUD server running at http://localhost:${PORT}`);
});

server.on("error", (err) => {
  console.error("Server error:", err.message);
  process.exit(1);
});
