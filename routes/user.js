//Import Express Js
const express = require("express");
const router = express.Router();

//Import Async handler
const asyncHandler = require("express-async-handler");

//Import JWT
const jwt = require("jsonwebtoken");

//Import Bcrypt Js
const bcrypt = require("bcryptjs");

//Import User Model
const {User,
       validateUpdateUser} = require("../models/User");

//Import the verify token function 
const {verifyTokenAndPrivilege,
       verifyTokenAndIsAdmin} = require("../middlewares/verifyToken");

//Routes

/**
*     @Role        Update User
*     @EndPoint    /api/user/:id
*     @method      Put
*     @access      Private (only account owner or admin)
*/
router.put("/:id", verifyTokenAndPrivilege, asyncHandler(
    async (req,res) => {
        //input validation
        const {error} = validateUpdateUser(req.body);
        if(error){
            res.status(400).json({message: error.details[0].message});
        }
        //Hashing password if sent
        if(req.body.passWord){
            const salt = await bcrypt.genSalt(10);
            req.body.passWord = await bcrypt.hash(req.body.passWord, salt);
        }
        //Assign data
        const updatedUser = await User.findByIdAndUpdate(req.params.id, {
            $set: {
                 email: req.body.email,
                 userName: req.body.userName,
                 passWord: req.body.passWord,
            }
        }, {
            new: true
        }).select("-passWord");
        //Send data to the client
        res.status(200).json(updatedUser);
    }
));

/**
*     @Role        Get All Users
*     @EndPoint    /api/user
*     @method      Get
*     @access      Private (only admin)
*/
router.get("/", verifyTokenAndIsAdmin, asyncHandler(
    async (req,res) => {
        //Users list 
        const userList = await User.find().select("-passWord");
        res.status(200).json(userList);
    }
));

/**
*     @Role        Get User By ID
*     @EndPoint    /api/user/:id
*     @method      Get
*     @access      Private (only account owner or admin)
*/
router.get("/:id", verifyTokenAndPrivilege, asyncHandler(
    async (req,res) => {
        //Retrieve user
        const user = await User.findById(req.params.id).select("-passWord");
        if(user){
            res.status(200).json(user);
        }
        else{
            res.status(404).json({message : "user not found!"});
        }
    }
));

/**
*     @Role        Delete User
*     @EndPoint    /api/user/:id
*     @method      Delete
*     @access      Private (only account owner or admin)
*/
router.delete("/:id", verifyTokenAndPrivilege, asyncHandler(
    async (req,res) => {
        //Find the user
        const user = await User.findByIdAndDelete(req.params.id);
        if(user){
            res.status(200).json({message: "user has been deleted!"});
        }
        else{
            res.status(404).json({message: "user not found!"});
        }
    }
));

//Export the router
module.exports = router;