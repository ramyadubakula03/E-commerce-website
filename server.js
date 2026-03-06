const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* Middleware */

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* MongoDB connection */

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

/* Models */

const Product = require("./models/Product");
const User = require("./models/User");

/* ---------------- PRODUCT API ---------------- */

/* Get all products */

app.get("/products", async (req,res)=>{

const products = await Product.find();

res.json(products);

});

/* ---------------- USER AUTH ---------------- */

/* Signup */

app.post("/signup", async (req,res)=>{

const {name,email,password} = req.body;

try{

const user = new User({
name:name,
email:email,
password:password
});

await user.save();

res.json({message:"Signup successful"});

}catch(err){

res.json({message:"Error creating user"});

}

});

/* Login */

app.post("/login", async (req,res)=>{

const {email,password} = req.body;

try{

const user = await User.findOne({
email:email,
password:password
});

if(user){

res.json({message:"Login successful"});

}else{

res.json({message:"Invalid email or password"});

}

}catch(err){

res.json({message:"Login error"});

}

});

/* ---------------- SERVER ---------------- */

app.listen(3000, ()=>{

console.log("Server running on http://localhost:3000");

});