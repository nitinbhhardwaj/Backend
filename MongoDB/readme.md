Last login: Thu Nov 19 10:54:15 on ttys000
(base) nitinbhardwaj@Nitins-MacBook-Air-3 ~ % mongosh
Current Mongosh Log ID:	6afff454e8aa3300d9e09fe5
Connecting to:		mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.1
Using MongoDB:		8.0.34
Using Mongosh:		2.14.1
mongosh 2.14.2 is available, run brew upgrade mongosh to update

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-11-14T11:40:02.358+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> use studentDB
switched to db studentDB
studentDB> db.students.insertMany([
|     {rollNo: 1, name: "Nitin", age: 20, course: "CSE"},
|     {rollNo: 2, name: "Rahul", age: 22, course: "CSE"},
|     {rollNo: 3, name: "Priya", age: 21, course: "IT"},
|     {rollNo: 4, name: "Aman", age: 19, course: "ECE"},
|     {rollNo: 5, name: "Sneha", age: 23, course: "CSE"}
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6afff4c0e8aa3300d9e09fe6'),
    '1': ObjectId('6afff4c0e8aa3300d9e09fe7'),
    '2': ObjectId('6afff4c0e8aa3300d9e09fe8'),
    '3': ObjectId('6afff4c0e8aa3300d9e09fe9'),
    '4': ObjectId('6afff4c0e8aa3300d9e09fea')
  }
}
studentDB> db.students.find({age: {$gt: 20}})
[
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fe7'),
    rollNo: 2,
    name: 'Rahul',
    age: 22,
    course: 'CSE'
  },
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fe8'),
    rollNo: 3,
    name: 'Priya',
    age: 21,
    course: 'IT'
  },
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fea'),
    rollNo: 5,
    name: 'Sneha',
    age: 23,
    course: 'CSE'
  }
]
studentDB> db.students.updateOne(
|     {name: "Nitin"},
|     {$set: {age: 21}}
| )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentDB> db.students.find({name: "Nitin"})
[
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fe6'),
    rollNo: 1,
    name: 'Nitin',
    age: 21,
    course: 'CSE'
  }
]
studentDB> db.students.find()
[
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fe6'),
    rollNo: 1,
    name: 'Nitin',
    age: 21,
    course: 'CSE'
  },
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fe7'),
    rollNo: 2,
    name: 'Rahul',
    age: 22,
    course: 'CSE'
  },
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fe8'),
    rollNo: 3,
    name: 'Priya',
    age: 21,
    course: 'IT'
  },
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fe9'),
    rollNo: 4,
    name: 'Aman',
    age: 19,
    course: 'ECE'
  },
  {
    _id: ObjectId('6afff4c0e8aa3300d9e09fea'),
    rollNo: 5,
    name: 'Sneha',
    age: 23,
    course: 'CSE'
  }
]
studentDB> 
