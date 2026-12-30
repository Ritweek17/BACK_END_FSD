// server.js
// MERN Assignment 4: FSD Notes Portal - Express Backend
// Serves PDF study notes from ./notes with:
//   - GET /api/notes                      List all available PDF notes with metadata
//   - GET /api/notes/search?q=<filename>  Case-insensitive filename search
//   - GET /api/notes/download/:filename   Download a PDF as an attachment (safe path check)
//   - GET /notes/:filename                Preview a PDF inline in the browser

const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = Number(process.env.PORT) || 5002;
const HOST = process.env.HOST ? process.env.HOST.trim() : "";
const NOTES_DIR = path.resolve(__dirname, "notes");
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5174";

const allowedOrigins = new Set([
  ...CLIENT_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean),
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);
app.use(express.json());

// Ensure the notes directory exists
if (!fs.existsSync(NOTES_DIR)) {
  fs.mkdirSync(NOTES_DIR, { recursive: true });
}

/**
 * Resolve a requested filename safely inside NOTES_DIR to prevent path traversal attacks.
 * Returns null if the filename attempts to leave NOTES_DIR or is not a PDF file.
 */
function resolveSafePdfPath(rawFilename) {
  if (typeof rawFilename !== "string" || !rawFilename.trim()) {
    return null;
  }

  // Reject separators and enforce basename matching
  const baseName = path.basename(rawFilename);
  if (baseName !== rawFilename || baseName.startsWith(".")) {
    return null;
  }
  if (path.extname(baseName).toLowerCase() !== ".pdf") {
    return null;
  }

  const resolved = path.resolve(NOTES_DIR, baseName);
  if (!resolved.startsWith(NOTES_DIR + path.sep)) {
    return null;
  }

  return { fileName: baseName, fullPath: resolved };
}

/**
 * Dynamically read all PDF note files and their metadata from disk.
 */
function getPdfNotes() {
  const entries = fs.readdirSync(NOTES_DIR, { withFileTypes: true });
  const notes = [];

  for (const entry of entries) {
    if (
      !entry.isFile() ||
      entry.name.startsWith(".") ||
      path.extname(entry.name).toLowerCase() !== ".pdf"
    ) {
      continue;
    }

    const fullPath = path.join(NOTES_DIR, entry.name);
    const stats = fs.statSync(fullPath);

    notes.push({
      filename: entry.name,
      size: stats.size,
      updatedAt: stats.mtime.toISOString(),
      previewUrl: `/notes/${encodeURIComponent(entry.name)}`,
      downloadUrl: `/api/notes/download/${encodeURIComponent(entry.name)}`,
    });
  }

  return notes.sort((a, b) => a.filename.localeCompare(b.filename));
}

// Inline PDF preview route
app.use(
  "/notes",
  (req, res, next) => {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static(NOTES_DIR, {
    dotfiles: "ignore",
    index: false,
    fallthrough: false,
    setHeaders: (res, filePath) => {
      if (path.extname(filePath).toLowerCase() === ".pdf") {
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "inline");
      }
    },
  })
);

app.use("/notes", (err, req, res, next) => {
  if (err.status === 404 || err.statusCode === 404 || err.code === "ENOENT") {
    return res.status(404).json({ message: "Note PDF not found" });
  }
  next(err);
});

// Root health / API info endpoint
app.get("/", (req, res) => {
  res.json({
    message: "FSD Notes Portal API is running",
    endpoints: [
      "GET /api/notes",
      "GET /api/notes/search?q=<filename>",
      "GET /api/notes/download/:filename",
      "GET /notes/:filename",
    ],
  });
});

// 1. GET /api/notes - List all PDF notes
app.get("/api/notes", (req, res) => {
  try {
    res.status(200).json(getPdfNotes());
  } catch (err) {
    res.status(500).json({ message: "Failed to list notes", error: err.message });
  }
});

// 2. GET /api/notes/search?q= - Search notes by filename (case-insensitive)
app.get("/api/notes/search", (req, res) => {
  try {
    const query = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
    const notes = getPdfNotes();
    if (!query) {
      return res.status(200).json(notes);
    }

    const filtered = notes.filter((note) =>
      note.filename.toLowerCase().includes(query)
    );
    res.status(200).json(filtered);
  } catch (err) {
    res.status(500).json({ message: "Failed to search notes", error: err.message });
  }
});

// 3. GET /api/notes/download/:filename - Force PDF file download
app.get("/api/notes/download/:filename", (req, res) => {
  const safe = resolveSafePdfPath(req.params.filename);
  if (!safe) {
    return res.status(400).json({ message: "Invalid PDF filename" });
  }

  if (!fs.existsSync(safe.fullPath)) {
    return res.status(404).json({ message: "Requested note PDF not found" });
  }

  res.download(safe.fullPath, safe.fileName, (err) => {
    if (err && !res.headersSent) {
      res.status(500).json({ message: "Failed to download file" });
    }
  });
});

// Error handler
app.use((err, req, res, next) => {
  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({ message: err.message });
  }
  console.error("Server error:", err);
  res.status(500).json({ message: "Internal server error" });
});

if (HOST) {
  app.listen(PORT, HOST, () => {
    console.log(`FSD Notes Portal API running at http://${HOST}:${PORT}`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`FSD Notes Portal API running at http://localhost:${PORT}`);
  });
}

module.exports = app;
