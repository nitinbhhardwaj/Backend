const express=require("express");
const mongoose=require("mongoose");
const app=express();
//read html file
app.use(express.urlencoded({extended:true}));
//connect to mongodb
mongoose.connect()