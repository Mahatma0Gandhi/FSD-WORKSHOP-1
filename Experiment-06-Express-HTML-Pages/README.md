# Experiment 06: Express Server Serving Separate HTML Pages

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the Node.js `fs` module, returning `404` for unknown routes.

## Steps to Run
1. Open a terminal in `Experiment-06-Express-HTML-Pages/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Visit:
   - `http://localhost:3000/` → Home Page
   - `http://localhost:3000/about` → About Page
   - `http://localhost:3000/contact` → Contact Page
   - `http://localhost:3000/services` → `Page not found` (HTTP 404)

## Result
The Express server read and served separate HTML files asynchronously via `fs/promises` for all defined routes and returned `404` for unknown paths.
