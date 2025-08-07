const express = require('express')
const bcrypt = require("bcrypt")
const path = require('path')
const mongoose = require('mongoose')
const { error } = require('console')
const { type } = require('os')
const { ref } = require('process')
const { Session } = require('inspector/promises')
const port = 3021

const app = express();

app.set('views',path.join(__dirname,'views'));
app.set('view engine' , 'ejs');
app.use(express.static(path.join(__dirname, 'views', 'public'))),
app.use(express.urlencoded({extended:true}));


mongoose.connect("mongodb://127.0.0.1:27017/user")
const db = mongoose.connection
db.once('open',()=>{
    console.log("MongoDB connected")
});

const userSchema = new mongoose.Schema({
    username:String,
    password: String
})

const Users = mongoose.model("datas",userSchema);

app.post("/login",(req, res)=>{
    res.render(login.ejs);
});
app.post("/signup",(req, res)=>{
    res.render("signup");
});
app.post("/login",async(req,res)=>{
    const {username,password}= req.body

    const user = new Users({
        username,
        password
    })
    await user.save();
    console.log(user);
    res.send("Form submitted");
    });
    app.post("/signup",async(req,res)=>{
    const {username,password}= req.body

    const user = new Users({
        username,
        password
    })

    await user.save();
    console.log(user);
    res.send("Form submitted");
    });

    app.post("/post",async(req,res)=>{
    const {username,password}= req.body

    const user = new Users({
        username,
        password
    })

    await user.save();
    console.log(user);
    res.send("Form submitted");
    });
app.listen(port, ()=>{
    console.log("Server started")})













