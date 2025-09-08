// This File handles any authentication or authorisation requests i.e Login and Signup

const router = require('express').Router();
const User = require('../models/user');
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');

router.post('/signup',async (req, res)=>{
    try {
        //1. If the User already exists -- return if user exists with response.
        const user  = await User.findOne({email : req.body.email});

        if(user){
            return res.status(400).send({
                message : "User Already Exists",
                success : false
            })
        }

        // status-400 bad request

        //2. If the User Not Exists -- Add to the Database


        //3. Encrypt the User Password
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        req.body.password = hashedPassword;  // Change original password to hashed password


        
        //4. Create a new user and add it to the database.
        const newUser = new User(req.body);
        await newUser.save();  // Saving user to database


        res.status(201).send({
            message : 'User Created Succesfully',
            success : true
        })
    } catch (error) {
        res.send({
            message : error.message,
            success : false
        });
    }
});

router.post('/login',async (req, res)=>{
    try {
        //1. Check for the user if he exists in database or not
        const user = await User.findOne({email : req.body.email}).select("+password");
        if(!user){
            return res.send({
                message : "User Doesn't exists",
                success : false
            });
        }


        //2. If Email exists and check if Password is correct or not
        const isValid = await bcrypt.compare(req.body.password, user.password);
        if(!isValid){
            return res.status(400).send({
                message : "Incorrect Password",
                success : false
            });
        }

        //3. User exists and Password correct -->  we use Json web token and we send in response
        const token = jwt.sign({userId : user._id}, process.env.SECRET_KEY, {expiresIn : "1d"});         //Create a jwt authentication token using 

        res.send({
            message : "User Logged In Succesfully",
            success : true,
            data : {email : req.body.email,
                password : req.body.password
            },
            token : token
        });
    } catch (error) {
        res.send({
            message : error.message,
            success : false
        })
    }
})

module.exports = router;

