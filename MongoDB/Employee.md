Last login: Tue Nov 17 09:14:04 on ttys000
(base) nitinbhardwaj@Nitins-MacBook-Air-3 ~ % mongosh
Current Mongosh Log ID:	6afe8c233fdb0854676446c3
Connecting to:		mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.1
Using MongoDB:		8.0.34
Using Mongosh:		2.14.1
mongosh 2.14.2 is available, run brew upgrade mongosh to update

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-11-14T11:40:02.358+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> Current Mongosh Log ID: ...
| test>
Uncaught:
SyntaxError: Missing semicolon. (1:7)

> 1 | Current Mongosh Log ID: ...
    |        ^
  2 | test>
  3 |

test> use EmployeeDB
switched to db EmployeeDB
EmployeeDB> db.createCollection("Employees")
{ ok: 1 }
EmployeeDB> db.Employees.find()

EmployeeDB> db
EmployeeDB
EmployeeDB> db.Employees.insertMany([
|   { EmpID: 101, Name: "Aman Sharma", Department: "IT", Designation: "Developer", Salary: 55000, Experience: 4, City: "Delhi" },
|   { EmpID: 102, Name: "Riya Verma", Department: "HR", Designation: "HR Executive", Salary: 35000, Experience: 2, City: "Noida" },
|   { EmpID: 103, Name: "Rahul Singh", Department: "IT", Designation: "Tester", Salary: 45000, Experience: 5, City: "Ghaziabad" },
|   { EmpID: 104, Name: "Priya Gupta", Department: "Finance", Designation: "Accountant", Salary: 40000, Experience: 3, City: "Mumbai" },
|   { EmpID: 105, Name: "Karan Mehta", Department: "IT", Designation: "Developer", Salary: 60000, Experience: 6, City: "Bangalore" }
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6afe8c723fdb0854676446c4'),
    '1': ObjectId('6afe8c723fdb0854676446c5'),
    '2': ObjectId('6afe8c723fdb0854676446c6'),
    '3': ObjectId('6afe8c723fdb0854676446c7'),
    '4': ObjectId('6afe8c723fdb0854676446c8')
  }
}
EmployeeDB> db.Employees.find()
[
  {
    _id: ObjectId('6afe8c723fdb0854676446c4'),
    EmpID: 101,
    Name: 'Aman Sharma',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 55000,
    Experience: 4,
    City: 'Delhi'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c5'),
    EmpID: 102,
    Name: 'Riya Verma',
    Department: 'HR',
    Designation: 'HR Executive',
    Salary: 35000,
    Experience: 2,
    City: 'Noida'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c6'),
    EmpID: 103,
    Name: 'Rahul Singh',
    Department: 'IT',
    Designation: 'Tester',
    Salary: 45000,
    Experience: 5,
    City: 'Ghaziabad'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c7'),
    EmpID: 104,
    Name: 'Priya Gupta',
    Department: 'Finance',
    Designation: 'Accountant',
    Salary: 40000,
    Experience: 3,
    City: 'Mumbai'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c8'),
    EmpID: 105,
    Name: 'Karan Mehta',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 60000,
    Experience: 6,
    City: 'Bangalore'
  }
]
EmployeeDB> db.Employees.find().pretty()
[
  {
    _id: ObjectId('6afe8c723fdb0854676446c4'),
    EmpID: 101,
    Name: 'Aman Sharma',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 55000,
    Experience: 4,
    City: 'Delhi'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c5'),
    EmpID: 102,
    Name: 'Riya Verma',
    Department: 'HR',
    Designation: 'HR Executive',
    Salary: 35000,
    Experience: 2,
    City: 'Noida'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c6'),
    EmpID: 103,
    Name: 'Rahul Singh',
    Department: 'IT',
    Designation: 'Tester',
    Salary: 45000,
    Experience: 5,
    City: 'Ghaziabad'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c7'),
    EmpID: 104,
    Name: 'Priya Gupta',
    Department: 'Finance',
    Designation: 'Accountant',
    Salary: 40000,
    Experience: 3,
    City: 'Mumbai'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c8'),
    EmpID: 105,
    Name: 'Karan Mehta',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 60000,
    Experience: 6,
    City: 'Bangalore'
  }
]
EmployeeDB> db.Employees.find({Department:"IT"})
[
  {
    _id: ObjectId('6afe8c723fdb0854676446c4'),
    EmpID: 101,
    Name: 'Aman Sharma',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 55000,
    Experience: 4,
    City: 'Delhi'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c6'),
    EmpID: 103,
    Name: 'Rahul Singh',
    Department: 'IT',
    Designation: 'Tester',
    Salary: 45000,
    Experience: 5,
    City: 'Ghaziabad'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c8'),
    EmpID: 105,
    Name: 'Karan Mehta',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 60000,
    Experience: 6,
    City: 'Bangalore'
  }
]
EmployeeDB> db.Employees.find({Salary:{$gt:40000}})
[
  {
    _id: ObjectId('6afe8c723fdb0854676446c4'),
    EmpID: 101,
    Name: 'Aman Sharma',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 55000,
    Experience: 4,
    City: 'Delhi'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c6'),
    EmpID: 103,
    Name: 'Rahul Singh',
    Department: 'IT',
    Designation: 'Tester',
    Salary: 45000,
    Experience: 5,
    City: 'Ghaziabad'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c8'),
    EmpID: 105,
    Name: 'Karan Mehta',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 60000,
    Experience: 6,
    City: 'Bangalore'
  }
]
EmployeeDB> db.Employees.find({Experience:{$gt:3}})
[
  {
    _id: ObjectId('6afe8c723fdb0854676446c4'),
    EmpID: 101,
    Name: 'Aman Sharma',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 55000,
    Experience: 4,
    City: 'Delhi'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c6'),
    EmpID: 103,
    Name: 'Rahul Singh',
    Department: 'IT',
    Designation: 'Tester',
    Salary: 45000,
    Experience: 5,
    City: 'Ghaziabad'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c8'),
    EmpID: 105,
    Name: 'Karan Mehta',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 60000,
    Experience: 6,
    City: 'Bangalore'
  }
]
EmployeeDB> db.Employees.find({Designation:"Developer"})
[
  {
    _id: ObjectId('6afe8c723fdb0854676446c4'),
    EmpID: 101,
    Name: 'Aman Sharma',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 55000,
    Experience: 4,
    City: 'Delhi'
  },
  {
    _id: ObjectId('6afe8c723fdb0854676446c8'),
    EmpID: 105,
    Name: 'Karan Mehta',
    Department: 'IT',
    Designation: 'Developer',
    Salary: 60000,
    Experience: 6,
    City: 'Bangalore'
  }
]
EmployeeDB> 
