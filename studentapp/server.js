
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Read HTML form data
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB connection successful"))
.catch((err) => console.log(err));

// Create schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    rollno: Number,
    branch: String
});

// Create model
const Student = mongoose.model("Student", studentSchema);

// Display HTML form
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname,"public", "index.html"));
});

// Store student data
app.post("/addStudent", async (req, res) => {
    try {
        const student = new Student({
            name: req.body.name,
            email: req.body.email,
            rollno: req.body.rollno,
            branch: req.body.branch
        });

        await student.save();

        res.send("Student data saved successfully");
    }
    catch (err) {
        res.send("Error saving student data");
        console.log(err);
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
