const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

async function runFileCRUD() {
  try {
    // CREATE
    await fs.writeFile(filePath, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    // READ (original)
    const originalContent = await fs.readFile(filePath, "utf8");
    console.log("Original content:");
    console.log(originalContent.trim());

    // UPDATE (append)
    await fs.appendFile(filePath, "Learning Node.js file system module.\n", "utf8");

    // READ (updated)
    const updatedContent = await fs.readFile(filePath, "utf8");
    console.log("\nUpdated content:");
    console.log(updatedContent.trim());

    // DELETE
    await fs.unlink(filePath);
    console.log("\nFile deleted.");
  } catch (err) {
    console.error("File operation error:", err.message);
  }
}

runFileCRUD();
