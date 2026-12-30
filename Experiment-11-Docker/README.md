# Experiment 11: Dockerizing a Node.js and MongoDB Application *(Value Added)*

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Write a `Dockerfile` for a Node.js and MongoDB application, build a Docker image, and run the container locally using environment variables.

## Steps to Run
1. Open a terminal in `Experiment-11-Docker/`.
2. Build the Docker image:
   ```bash
   docker build -t fsd-student-api .
   ```
3. Run the container (pass your MongoDB URI at runtime; never hardcode credentials in `Dockerfile`):
   ```bash
   docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
   ```
4. Check status and logs:
   ```bash
   docker ps
   docker logs student-api
   ```
5. Open `http://localhost:3000/` to verify `Student API is running`.
6. Stop and remove when finished:
   ```bash
   docker stop student-api && docker rm student-api
   ```

*(Note: To use `npm ci` inside the Dockerfile for deterministic builds, generate `package-lock.json` first with `npm install` and update `RUN npm install --omit=dev` to `RUN npm ci --omit=dev`.)*

## Result
The Node.js API was packaged into a Docker image (`fsd-student-api`), started as a container with mapped port `3000:3000`, and verified via `docker ps` and browser/Postman.
