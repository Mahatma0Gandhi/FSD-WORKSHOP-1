# Experiment 04: Building a Basic GraphQL API

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Set up a basic GraphQL API using GraphQL with Express integration (`express-graphql`) and test queries using GraphiQL.

## Steps to Run
1. Open a terminal in `Experiment-04-GraphQL-API/`.
2. Install dependencies:
   ```bash
   npm install
   ```
   *(If installing manually from scratch: `npm install express@4 graphql express-graphql`)*
3. Start the server:
   ```bash
   node server.js
   ```
4. Open `http://localhost:4000/graphql` in a browser and run the sample queries:
   ```graphql
   query {
     students { id name age branch }
   }
   ```
   ```graphql
   query {
     student(id: "1") { name branch }
   }
   ```

## Result
The GraphQL API returned only the requested fields for all students and for a single student queried by ID.
