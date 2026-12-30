import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

async function sendHtmlPage(fileName, res) {
  const filePath = path.join(__dirname, "public", fileName);
  try {
    const html = await readFile(filePath, "utf8");
    res.status(200).type("html").send(html);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).type("text/plain").send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
