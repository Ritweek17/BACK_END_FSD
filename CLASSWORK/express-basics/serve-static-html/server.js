import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pagesDir = path.join(__dirname, "pages");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Helper to read and send an HTML file from ./pages using the fs module
function serveHtmlPage(res, fileName, errorMessage) {
    const filePath = path.join(pagesDir, fileName);
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            res.status(500).type("text/plain").send(errorMessage);
            return;
        }
        res.status(200).type("text/html; charset=utf-8").send(data);
    });
}

app.get("/", (req, res) => {
    serveHtmlPage(res, "index.html", "Error reading index file");
});

app.get("/about", (req, res) => {
    serveHtmlPage(res, "about.html", "Error reading about file");
});

app.get("/contact", (req, res) => {
    serveHtmlPage(res, "contact.html", "Error reading contact file");
});

app.use((req, res) => {
    res.status(404).type("text/html; charset=utf-8").send(
        "<h1>404 - Page Not Found</h1><a href='/'>Go to Home Page</a>"
    );
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
