//Import Async Handler
const asyncHandler = require("express-async-handler");

//Import Bcrypt JS
const bcrypt = require("bcryptjs");

//Import User Model
const {User,
       validateRegisterUser,
       validateLoginUser} = require("../models/User");

//Route Handlers

/**
*     @Role        Register New User
*     @EndPoint    /api/auth/register
*     @method      Post
*     @access      Public
*/
const registerNewUser = asyncHandler(
    async (req,res) => {
        //input validation
        const {error} = validateRegisterUser(req.body);
        if(error){
            return res.status(400).json({message: error.details[0].message});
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
        });
        const result = await user.save();
        //Generate Token
        const token = user.generateToken();
        //Excluding the Password
        const { passWord, ...other } = result._doc;
        res.status(201).json({...other, token});
    }
);

/**
*     @Role        Login User
*     @EndPoint    /api/auth/login
*     @method      Post
*     @access      Public
*/
const loginUser = asyncHandler(
    async (req,res) => {
        //input validation
        const {error} = validateLoginUser(req.body);
        if(error){
            return res.status(400).json({message: error.details[0].message});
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
        //Generate Token
        const token = user.generateToken();
        const { passWord, ...other} = user._doc;
        res.status(200).json({...other, token});
        
    }
);

//Export Route Handlers
module.exports = {
    registerNewUser,
    loginUser
};