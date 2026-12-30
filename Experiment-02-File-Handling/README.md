# Experiment 02: File Handling Using the Node.js fs Module

**Course Outcome:** CO2 | **Knowledge Level:** K3

## Aim
Perform create, read, update, and delete (CRUD) operations on files using the asynchronous promise-based Node.js `fs` module (`fs/promises`) with `try/catch` error handling.

## Steps to Run
1. Open a terminal in `Experiment-02-File-Handling/`.
2. Run:
   ```bash
   node file-crud.js
   ```
3. To inspect `notes.txt` manually, temporarily comment out `await fs.unlink(filePath);`.

## Result
`notes.txt` was successfully created, read, appended/updated, read again, and deleted using `fs/promises`.
