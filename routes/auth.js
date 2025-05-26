//Import Express JS
const express = require("express");
const router = express.Router();

//Import Bcrypt JS
const bcrypt = require("bcryptjs");

//Import Async Handler
const asyncHandler = require("express-async-handler");

//Import JWT
const jwt = require("jsonwebtoken");

//Import User Model
const {User,
       validateRegisterUser,
       validateLoginUser} = require("../models/User");

//Routes
/**
*     @Role        Register New User
*     @EndPoint    /api/auth/register
*     @method      Post
*     @access      Public
*/
router.post("/register", asyncHandler(
    async (req,res) => {
        //input validation
        const {error} = validateRegisterUser(req.body);
        if(error){
            res.status(400).json({message: error.details[0].message});
        }
        //checking if the user exists
        let user = await User.findOne({email : req.body.email});
        if(user){
            res.status(400).json({message : "User already exist"});
        }
        //Hashing the password
        const salt = await bcrypt.genSalt(10);
        req.body.passWord = await bcrypt.hash(req.body.passWord, salt);
        //Constructing User
        user = new User({
            email: req.body.email,
            userName: req.body.userName,
            passWord: req.body.passWord,
            isAdmin: req.body.isAdmin,
        });
        const result = await user.save();
        const token = jwt.sign({id: user._id, isAdmin: user.isAdmin}, process.env.JWT_SECRET_KEY);
        //Excluding the Password
        const { passWord, ...other } = result._doc;
        res.status(201).json({...other, token});
    }
));

/**
*     @Role        Login User
*     @EndPoint    /api/auth/login
*     @method      Post
*     @access      Public
*/
router.post("/login", asyncHandler(
    async (req,res) => {
        //input validation
        const {error} = validateLoginUser(req.body);
        if(error){
            res.status(400).json({message: error.details[0].message});
        }
        //check if the user exists
        let user = await User.findOne({email: req.body.email});
        if(!user){
            res.status(400).json({message: "Email or password is not valid!"});
        }
        //Compare the password
        const isPassWordMatched = await bcrypt.compare(req.body.passWord, user.passWord);
        if(!isPassWordMatched){
            res.status(400).json({message: "Email or password is not valid!"});
        }
        const token = jwt.sign({id: user._id, isAdmin: user.isAdmin}, process.env.JWT_SECRET_KEY);
        const { passWord, ...other} = user._doc;
        res.status(200).json({...other, token});
        
    }
));

module.exports = router;