# Experiment 10: Version Control and GitHub Submission

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Push the MongoDB and Express project to GitHub with a proper `README.md`, a `.gitignore` file, and a clean folder structure without exposing secrets or `node_modules/`.

## Steps to Run
1. Create an empty repository named `FSD-Workshop-I-Experiments` on GitHub (without initializing a README).
2. Confirm `.gitignore` in the repository root excludes `node_modules/` and `.env`.
3. Run the Git workflow listed in `git-commands.txt`:
   ```bash
   git init
   git add .
   git commit -m "Experiment 10: Version control and GitHub submission"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/FSD-Workshop-I-Experiments.git
   git push -u origin main
   ```
4. Refresh your GitHub repository page and confirm no `.env` or `node_modules/` files were uploaded.

## Result
The project was initialized with Git, committed cleanly, and pushed to GitHub with `.gitignore` protecting secrets and dependencies.
