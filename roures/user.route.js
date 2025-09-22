const route = require('express').Router();
const { body, validationResult } = require('express-validator');
route.post("/register", 
    //INPUT VALIDATION
    //FOR NAME 
    body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is missing")
    .isLength({min:5})
    .withMessage("Name must have atlest 5 characters"),
    //FOR EMAIL
    body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is missing")
    .isEmail()
    .withMessage("This is not a valid email"),
    //FOR PASSWORD
    body("password")
    .trim()
    .isLength({min:5})
    .withMessage("Password must have atlest 5 characters")
    .isStrongPassword()
    .withMessage("This is not a strong password"),
    //FOR DOB
    body("dob")
    .trim()
    .isDate()
    .withMessage("Please enter a valid date")
    .withMessage("Date of birth is messing"),
    (req, res, next)=>{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({
                errors: errors.array()
            })
        }
        next();
    },
    (req, res)=>{
     try {
      const { name, email, password, dob } = req.body;   
      res.send({name, email, password, dob});
     } catch (error) {
        res.status(500).json({
            message: error.message
        })
     }
});

//USER LOGIN
route.post("/login", 
    
    //FOR EMAIL
    body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is missing")
    .isEmail()
    .withMessage("This is not a valid email"),
    //FOR PASSWORD
    body("password")
    .trim()
    .isLength({min:5})
    .withMessage("Password must have atlest 5 characters")
    .isStrongPassword()
    .withMessage("This is not a strong password"),
    
    (req, res, next)=>{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({
                errors: errors.array()
            })
        }
        next();
    },
    (req, res)=>{
     try {
      const { email, password, } = req.body;   
      res.status(201).send("Successfully logedin")
     } catch (error) {
        res.status(500).json({
            message: error.message
        })
     }
});


module.exports = route;