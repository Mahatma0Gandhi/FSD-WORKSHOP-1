const http = require("http");

const PORT = 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 },
];

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // GET /students
  if (method === "GET" && url === "/students") {
    return sendJSON(res, 200, students);
  }

  // POST /students
  if (method === "POST" && url === "/students") {
    try {
      const data = await parseBody(req);
      if (!data.name || typeof data.age !== "number") {
        return sendJSON(res, 400, { error: "Valid 'name' and numeric 'age' are required" });
      }
      const newStudent = {
        id: Date.now(),
        name: data.name,
        age: data.age,
      };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch {
      return sendJSON(res, 400, { error: "Invalid JSON body" });
    }
  }

  // Match /students/:id
  const match = url.match(/^\/students\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);

    // PUT /students/:id
    if (method === "PUT") {
      if (index === -1) {
        return sendJSON(res, 404, { error: "Student not found" });
      }
      try {
        const data = await parseBody(req);
        if (data.name !== undefined) students[index].name = data.name;
        if (data.age !== undefined) {
          if (typeof data.age !== "number") {
            return sendJSON(res, 400, { error: "'age' must be a number" });
          }
          students[index].age = data.age;
        }
        return sendJSON(res, 200, students[index]);
      } catch {
        return sendJSON(res, 400, { error: "Invalid JSON body" });
      }
    }

    // DELETE /students/:id
    if (method === "DELETE") {
      if (index === -1) {
        return sendJSON(res, 404, { error: "Student not found" });
      }
      students.splice(index, 1);
      return sendJSON(res, 200, { message: "Student deleted" });
    }
  }

  // Unrecognized route
  return sendJSON(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
