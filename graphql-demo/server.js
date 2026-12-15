
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

const students = [
    { id: 1, name: "Amit", age: 20 },
    { id: 2, name: "Riya", age: 21 },
    { id: 3, name: "Rahul", age: 22 }
];

const schema = buildSchema(`
    type Student {
        id: Int
        name: String
        age: Int
    }

    type Query {
        hello: String
        getStudents: [Student]
        getStudent(id: Int): Student
        getStudentByName(name: String): Student
    }
`);

const root = {
    hello: () => "Welcome to GraphQL API",

    getStudents: () => students,

    getStudent: (args) =>
        students.find(s => s.id === args.id),

    getStudentByName: (args) =>
        students.find(
            s => s.name.toLowerCase() === args.name.toLowerCase()
        )
};

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log("Server running on port 4000");
});
