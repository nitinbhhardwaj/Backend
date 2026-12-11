const express=require("express");
const mongoose=require("mongoose");
const app=express();
//read html file
app.use(express.static(__dirname+"/public"));