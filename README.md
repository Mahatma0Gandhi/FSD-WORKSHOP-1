# FSD Workshop-I Experiments (25VA351)

**ABES Engineering College, Ghaziabad**  
*(An Autonomous College, Affiliated to Dr. A.P.J. Abdul Kalam Technical University, Lucknow)*

- **Student Name:** `[Your Name]`
- **Roll Number:** `[Your Roll Number]`
- **Branch / Section:** B.Tech (ELCE) – `[Section A / B]`
- **Semester / Session:** III (ODD Semester) / 2026-27
- **Course Name:** FSD Workshop-I
- **Course Code:** 25VA351
- **Faculty Member:** Mr. Zishan

## Index of Experiments

| S.No | Exp. No. | Experiment Title | Folder | Screenshot(s) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | Node.js Event-Driven Programming and Event Loop | [`Experiment-01-Event-Loop`](./Experiment-01-Event-Loop) | `output/Experiment-01.png` |
| 2 | 2 | File Handling Using the Node.js fs Module | [`Experiment-02-File-Handling`](./Experiment-02-File-Handling) | `output/Experiment-02.png` |
| 3 | 3 | Creating a Basic HTTP Server Using Node.js | [`Experiment-03-HTTP-Server`](./Experiment-03-HTTP-Server) | `output/Experiment-03.png` |
| 4 | 4 | Building a Basic GraphQL API | [`Experiment-04-GraphQL-API`](./Experiment-04-GraphQL-API) | `output/Experiment-04.png` |
| 5 | 5 | Implementing GET, POST, PUT and DELETE Routes in Node.js | [`Experiment-05-CRUD-Routes`](./Experiment-05-CRUD-Routes) | `output/Experiment-05-*.png` |
| 6 | 6 | Express Server Serving Separate HTML Pages | [`Experiment-06-Express-HTML-Pages`](./Experiment-06-Express-HTML-Pages) | `output/Experiment-06.png` |
| 7 | 7 | MongoDB Database and Collection Setup | [`Experiment-07-MongoDB-Setup`](./Experiment-07-MongoDB-Setup) | `output/Experiment-07.png` |
| 8 | 8 | MongoDB CRUD Operations Using mongosh | [`Experiment-08-Mongosh-CRUD`](./Experiment-08-Mongosh-CRUD) | `output/Experiment-08.png` |
| 9 | 9 | Developing a REST API Using Express and MongoDB | [`Experiment-09-REST-API`](./Experiment-09-REST-API) | `output/Experiment-09.png` |
| 10 | 10 | Version Control and GitHub Submission | [`Experiment-10-Git-GitHub`](./Experiment-10-Git-GitHub) | `output/Experiment-10.png` |
| 11 | 11 | Dockerizing a Node.js and MongoDB Application *(Value Added)* | [`Experiment-11-Docker`](./Experiment-11-Docker) | `output/Experiment-11.png` |
| 12 | 12 | Student Management System Using MERN, Docker and Render *(Value Added)* | [`Experiment-12-MERN-Student-System`](./Experiment-12-MERN-Student-System) | `output/Experiment-12.png` |

## Commit & Push Workflow

Run and verify each experiment in order, save its screenshot(s) in `output/`, and commit/push individually:

```bash
git init
git branch -M main
git remote add origin https://github.com/<USERNAME>/FSD-Workshop-I-Experiments.git

git add .gitignore README.md output/ Experiment-01-Event-Loop/
git commit -m "Experiment 01: Node.js event loop"
git push -u origin main
```

Repeat the `git add`, `git commit`, and `git push` steps for Experiments 02 through 12.

## Important Notes

- Do **not** commit `node_modules/`, `.env` files, database passwords, or API keys.
- Use `.env.example` files as templates and create local `.env` files before running database-backed experiments.
