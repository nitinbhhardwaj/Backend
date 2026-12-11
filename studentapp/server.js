const express=require("express");
const mongoose=require("mongoose");
const app=express();
//read html file
app.use(express.urlencoded({extended:true}));
//connect to mongodb
mongoose.connect("mongodb://127.00.1:27017/studentDB")
.then(()=>console.log("mongodb connection successful"))
.catch((err)=>console.log(err));
//create schema
const studentSchema=new mongoose.Schema({
    name:String,
    email:String,
    rollno:Number,
    branch:String
});
//create model for student form
const Student=mongoose.model("Student",studentSchema);
//display html form
const path=require("path");
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});
//store student data
app.post("/submit",async(req,res)=>{
    try{
        const student=new Student({
            name:req.body.name,
            email:req.body.email,
            rollno:req.body.rollno,
            branch:req.body.branch
        });
        await student.save();
        res.send("Student data saved successfully");
    }catch(err){
        res.status(400).send("Error saving student data");
    }
});
