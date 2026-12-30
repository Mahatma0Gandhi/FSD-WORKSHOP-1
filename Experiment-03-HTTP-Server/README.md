# Experiment 03: Creating a Basic HTTP Server Using Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create a basic HTTP server using `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers and status code (`200 OK`).

## Steps to Run
1. Open a terminal in `Experiment-03-HTTP-Server/`.
2. Run:
   ```bash
   node server.js
   ```
3. Open `http://localhost:3000` in a browser or Postman.
4. Verify:
   - **Body:** `Hello World`
   - **Status:** `200 OK`
   - **Headers:** `Content-Type: text/plain; charset=utf-8` and `X-Workshop: FSD-Workshop-I`
5. Stop the server with `Ctrl+C`.

## Result
The HTTP server responded with `"Hello World"`, status code `200 OK`, and the configured response headers.
