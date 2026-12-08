
# MongoDB CRUD – Employee Management System

## 1. Aim
To perform database creation, insertion, read, update, delete, sorting, filtering and aggregation operations using MongoDB for an Employee Management System.

## 2. Software and Environment
- MongoDB Server: 8.0.34
- MongoDB Shell (mongosh): 2.14.1
- Interface: macOS Terminal
- Database: `CompanyDB`
- Collection: `Employees`

## 3. Database and Collection Creation

Open MongoDB Shell:

```bash
mongosh
```

Select the database and create the collection:

```javascript
use CompanyDB
db.createCollection("Employees")
show collections
```

## 4. Q1 – Insert Employee Records

Insert 10 employee records:

```javascript
db.Employees.insertMany([
  {employeeId:101,name:"Amit Sharma",age:28,department:"IT",designation:"Developer",salary:60000,city:"Delhi"},
  {employeeId:102,name:"Anjali Verma",age:32,department:"HR",designation:"Manager",salary:75000,city:"Noida"},
  {employeeId:103,name:"Rahul Singh",age:24,department:"IT",designation:"Tester",salary:35000,city:"Ghaziabad"},
  {employeeId:104,name:"Priya Gupta",age:29,department:"Finance",designation:"Accountant",salary:55000,city:"Delhi"},
  {employeeId:105,name:"Arjun Mehta",age:35,department:"IT",designation:"Manager",salary:90000,city:"Gurugram"},
  {employeeId:106,name:"Sneha Kapoor",age:26,department:"Marketing",designation:"Executive",salary:18000,city:"Noida"},
  {employeeId:107,name:"Rohit Kumar",age:31,department:"IT",designation:"Developer",salary:65000,city:"Ghaziabad"},
  {employeeId:108,name:"Neha Agarwal",age:23,department:"HR",designation:"Recruiter",salary:30000,city:"Delhi"},
  {employeeId:109,name:"Vikas Yadav",age:38,department:"Finance",designation:"Manager",salary:85000,city:"Gurugram"},
  {employeeId:110,name:"Ayesha Khan",age:27,department:"Marketing",designation:"Analyst",salary:45000,city:"Noida"}
])
```

Display all employees:

```javascript
db.Employees.find()
```

**Result:** 10 employee records inserted successfully.

## 5. Q2 – Read Operations

### a) Display all employees

```javascript
db.Employees.find()
```

### b) Display employees working in the IT department

```javascript
db.Employees.find({department:"IT"})
```

### c) Display employees whose salary is greater than 50000

```javascript
db.Employees.find({salary:{$gt:50000}})
```

### d) Display employees whose designation is Manager

```javascript
db.Employees.find({designation:"Manager"})
```

**Result:** All read queries executed successfully.

## 6. Q3 – Update Operations

### a) Update the salary of employee 101 to 70000

```javascript
db.Employees.updateOne(
  {employeeId:101},
  {$set:{salary:70000}}
)
```

### b) Change employee 103's department to Development

```javascript
db.Employees.updateOne(
  {employeeId:103},
  {$set:{department:"Development"}}
)
```

### c) Change employee 104's designation to Senior Accountant

```javascript
db.Employees.updateOne(
  {employeeId:104},
  {$set:{designation:"Senior Accountant"}}
)
```

### d) Increase the salary of all IT employees by 10%

```javascript
db.Employees.updateMany(
  {department:"IT"},
  {$mul:{salary:1.10}}
)
```

**Result:** All update operations executed successfully. Three employees matched the IT department condition for the 10% salary increase.

## 7. Q5 – Sorting and Filtering

### a) Display employees in descending order of salary

```javascript
db.Employees.find().sort({salary:-1})
```

### b) Display the top 5 highest-paid employees

```javascript
db.Employees.find().sort({salary:-1}).limit(5)
```

### c) Find employees whose age is between 25 and 35

```javascript
db.Employees.find({age:{$gte:25,$lte:35}})
```

### d) Find employees whose names start with A

```javascript
db.Employees.find({name:{$regex:"^A",$options:"i"}})
```

**Result:** All sorting and filtering queries executed successfully.

## 8. Q6 – Aggregation Operations

### a) Calculate the average salary of all employees

```javascript
db.Employees.aggregate([
  {$group:{_id:null,averageSalary:{$avg:"$salary"}}}
])
```

**Result:** Average salary = 59050.

### b) Find the highest-paid employee

```javascript
db.Employees.aggregate([
  {$sort:{salary:-1}},
  {$limit:1}
])
```

**Result:** Arjun Mehta was the highest-paid employee, with a salary of approximately 99000.

### c) Count the number of employees in each department

```javascript
db.Employees.aggregate([
  {$group:{_id:"$department",totalEmployees:{$sum:1}}}
])
```

### d) Calculate the average salary in each department

```javascript
db.Employees.aggregate([
  {$group:{_id:"$department",averageSalary:{$avg:"$salary"}}}
])
```

**Result:** Both department-wise aggregation queries executed successfully.

## 9. Q4 – Delete Operations

### a) Delete the employee with employeeId 110

```javascript
db.Employees.deleteOne({employeeId:110})
```

### b) Delete employees whose salary is below 20000

```javascript
db.Employees.deleteMany({salary:{$lt:20000}})
```

### c) Delete employees belonging to the HR department

```javascript
db.Employees.deleteMany({department:"HR"})
```

**Result:** The delete operations returned deletedCount values of 1, 1 and 2 respectively.

## 10. Final Verification

Display the remaining employee records:

```javascript
db.Employees.find()
```

**Result:** 6 employee records remained after all delete operations.

## 11. Conclusion

The Employee Management System practical was completed successfully using MongoDB. A database and collection were created, and insertion, read, update, delete, sorting, filtering and aggregation operations were performed using MongoDB Shell.

---

