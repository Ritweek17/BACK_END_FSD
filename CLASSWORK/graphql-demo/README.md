# GraphQL Student API (Experiment 4 & MERN Assignment 3)

## Objective
Provide a GraphQL API built with Express and `express-graphql` supporting `hello`, list students, single student lookup, and the `addStudent` mutation, with GraphiQL enabled for interactive exploration.

## Technologies
- Node.js (CommonJS)
- Express.js v5
- `express-graphql` & `graphql`

## File Structure
- `server.js` — GraphQL schema, resolvers (`hello`, `getStudents`, `getStudent`, `addStudent`), input validation, and `/graphql` endpoint
- `package.json` & `package-lock.json` — Dependencies and `start` script

## Installation
```bash
npm install
```

## Execution
```bash
npm start
```
Default port: `3000` (override with `PORT=4000 npm start`). Open `http://localhost:3000/graphql` for GraphiQL.

## Sample Queries, Mutation & Expected Output

```graphql
query {
  hello
  getStudents { id name age }
  getStudent(id: 2) { id name age }
}
```
Returns `"Welcome to GraphQL API"`, the initial 3 students, and Riya (`id: 2`).

```graphql
mutation {
  addStudent(name: "Sneha", age: 20) {
    id
    name
    age
  }
}
```
Returns `{ "data": { "addStudent": { "id": 4, "name": "Sneha", "age": 20 } } }` (invalid names or ages outside `1-120` return a GraphQL error).
