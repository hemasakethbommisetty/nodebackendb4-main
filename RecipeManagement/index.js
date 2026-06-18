require("dotenv").config();
const express = require('express');
const app = express()
const Recipe = require('./models/recipe')
const connectdb = require('./config/db')
const recipeRoute = require("./router/recipeRoute")
const authroute = require('./router/authRouter');
const { register } = require('./controller/authController');
//middleware
app.use(express.json())


connectdb()

app.use("/api",recipeRoute)
app.use("/auth",authroute)


app.get("/",(req,res)=>{
   res.send("server is working ")
})



app.listen(4002,()=>{
    console.log("server .started")
})