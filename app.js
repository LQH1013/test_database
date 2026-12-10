const express = require("express");

const app = express();

app.get("/",(req,res)=>(
  res.send("hello world!")
))

app.get("/user",(req,res)=>{
  res.send("my the lddqz!")
})

app.listen(80,()=>{})

