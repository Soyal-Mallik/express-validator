const express = require('express');
const app = express();
const port = 3000;
const userRouter = require('./roures/user.route');
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static("public"));
app.use("/", userRouter);
const { body, validationResult } = require('express-validator');
app.get("/", (req, res)=>{
    res.status(200).send("This is home route");
});
app.get("/register", (req, res)=>{
        res.sendFile(__dirname + "/registration.html");
    
});
app.get("/login", (req, res)=>{
        res.sendFile(__dirname + "/login.html");
    
});


app.listen(port, ()=>{
    console.log(`server is running at http://localhost:${port}`);
});