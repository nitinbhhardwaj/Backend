const express=require("express");
const mongoose=require("mongoose");
const app=express();
//read html file
app.use(express.urlencoded({extended:true}));
//connect to mongodb
mongoose.connect("mongodb://localhost:27017/studentDB",{useNewUrlParser:true,useUnifiedTopology:true})
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));