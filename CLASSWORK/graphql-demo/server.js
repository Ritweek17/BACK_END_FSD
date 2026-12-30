const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Sample in-memory student data
const students = [
  { id: 1, name: "Amit", age: 20 },
  { id: 2, name: "Riya", age: 21 },
  { id: 3, name: "Rahul", age: 22 }
];
let nextId = students.length + 1;

// Create GraphQL Schema (supports Experiment 4 queries + MERN Assignment 3 addStudent mutation)
const schema = buildSchema(`
  type Student {
    id: Int!
    name: String!
    age: Int!
  }

  type Query {
    hello: String
    getStudents: [Student!]!
    getStudent(id: Int!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!): Student!
  }
`);

// Resolver functions
const root = {
  hello: () => {
    return "Welcome to GraphQL API";
  },

  getStudents: () => {
    return students;
  },

  getStudent: ({ id }) => {
    return students.find((s) => s.id === id) || null;
  },

  addStudent: ({ name, age }) => {
    const trimmedName = typeof name === "string" ? name.trim() : "";
    if (!trimmedName) {
      throw new Error("Student name is required.");
    }
    if (!Number.isInteger(age) || age < 1 || age > 120) {
      throw new Error("Age must be an integer between 1 and 120.");
    }

    const newStudent = { id: nextId++, name: trimmedName, age };
    students.push(newStudent);
    return newStudent;
  }
};

// Info route
app.get('/', (req, res) => {
  res.json({
    message: "GraphQL Student API is running",
    graphqlEndpoint: "/graphql",
    graphiql: true
  });
});

// GraphQL endpoint with GraphiQL enabled for interactive testing.
// customFormatErrorFn avoids a crash with graphql@17 where top-level formatError was removed.
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true,
  customFormatErrorFn: (err) => (
    typeof err.toJSON === "function"
      ? err.toJSON()
      : { message: err.message, locations: err.locations, path: err.path }
  )
}));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
});
