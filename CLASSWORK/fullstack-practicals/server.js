// server.js
// Full Stack Student Management System - Express.js & Mongoose CRUD Backend

require("dotenv").config();
const http = require("http");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST ? process.env.HOST.trim() : "";
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/college";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

// Enable CORS for the React frontend (supports comma-separated CLIENT_ORIGIN values for deployment)
const allowedOrigins = new Set([
  ...CLIENT_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean),
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no Origin header (curl, Postman, same-origin) or allowed frontend origins
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Student Schema and Model
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    rollno: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model("Student", studentSchema);

/**
 * Validate and sanitize student fields from request body.
 * Returns { error } if invalid, or { data } with trimmed fields if valid.
 */
function validateStudentInput(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const rollno =
    typeof body?.rollno === "string" || typeof body?.rollno === "number"
      ? String(body.rollno).trim()
      : "";
  const course = typeof body?.course === "string" ? body.course.trim() : "";

  if (!name || !rollno || !course) {
    return { error: "Name, roll number, and course are all required." };
  }

  return { data: { name, rollno, course } };
}

/**
 * Helper to verify a valid MongoDB ObjectId before querying.
 */
function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// Health check / root route
app.get("/", (req, res) => {
  res.json({
    message: "Student Management API is running",
    endpoints: [
      "POST /students",
      "GET /students",
      "GET /students/:id",
      "PUT /students/:id",
      "DELETE /students/:id",
    ],
  });
});

// 1. POST /students - Insert a new student
app.post("/students", async (req, res) => {
  try {
    const { error, data } = validateStudentInput(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const student = new Student(data);
    const savedStudent = await student.save();

    res.status(201).json({
      message: "Student added successfully",
      student: savedStudent,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 2. GET /students - Retrieve all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: "Failed to retrieve students", error: err.message });
  }
});

// 3. GET /students/:id - Retrieve a particular student by ID
app.get("/students/:id", async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: "Failed to retrieve student", error: err.message });
  }
});

// 4. PUT /students/:id - Update student information by ID
app.put("/students/:id", async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const { error, data } = validateStudentInput(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student: updatedStudent,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 5. DELETE /students/:id - Delete a student by ID
app.delete("/students/:id", async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student deleted successfully",
      student: deletedStudent,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete student", error: err.message });
  }
});

// Handle malformed JSON payloads and unexpected errors cleanly
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON request body" });
  }
  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({ message: err.message });
  }
  console.error("Unhandled server error:", err);
  res.status(500).json({ message: "Internal server error" });
});

/**
 * Bind an HTTP server to a specific host and port as a Promise.
 */
function listenOnHost(host) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(app);
    server.once("error", reject);
    server.listen(PORT, host, () => {
      server.removeListener("error", reject);
      resolve(server);
    });
  });
}

/**
 * Connect to MongoDB first, then start the Express server on port 5000.
 * When HOST is set (e.g., HOST=0.0.0.0 in Docker/Render), bind to that interface directly.
 * Otherwise, bind loopback (127.0.0.1 + ::1) so macOS AirPlay on *:5000 does not intercept localhost.
 * Exits with a non-zero code if MongoDB connection fails.
 */
async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    const servers = [];
    if (HOST) {
      servers.push(await listenOnHost(HOST));
      console.log(`Server is running on http://${HOST}:${PORT}`);
    } else {
      // Bind IPv4 loopback (127.0.0.1) so localhost/127.0.0.1 works even when macOS AirPlay uses *:5000
      servers.push(await listenOnHost("127.0.0.1"));

      // Also bind IPv6 loopback (::1) so http://localhost:5000 works on macOS without hitting AirPlay
      try {
        servers.push(await listenOnHost("::1"));
      } catch (ipv6Err) {
        if (ipv6Err.code !== "EAFNOSUPPORT" && ipv6Err.code !== "EADDRNOTAVAIL") {
          console.warn("IPv6 loopback (::1) listener skipped:", ipv6Err.message);
        }
      }

      console.log(`Server is running on http://localhost:${PORT} (and http://127.0.0.1:${PORT})`);
    }

    // Graceful shutdown for Docker / cloud platforms
    const shutdown = async (signal) => {
      console.log(`\nReceived ${signal}. Closing server and MongoDB connection...`);
      await Promise.all(
        servers.map(
          (srv) => new Promise((resolve) => srv.close(() => resolve()))
        )
      );
      await mongoose.connection.close();
      process.exit(0);
    };

    process.once("SIGTERM", () => shutdown("SIGTERM"));
    process.once("SIGINT", () => shutdown("SIGINT"));
  } catch (err) {
    console.error("Startup failed:", err.message);
    process.exit(1);
  }
}

startServer();
