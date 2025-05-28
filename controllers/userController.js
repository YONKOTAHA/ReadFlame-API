//Import Async handler
const asyncHandler = require("express-async-handler");

//Import Bcrypt Js
const bcrypt = require("bcryptjs");

//Import User Model
const {User,
       validateUpdateUser} = require("../models/User");

//Route Handlers

/**
*     @Role        Get All Users
*     @EndPoint    /api/user
*     @method      Get
*     @access      Protected (only admin)
*/
const getAllUsers = asyncHandler(
    async (req,res) => {
        //Users list 
        const userList = await User.find().select("-passWord");
        res.status(200).json(userList);
    }
);

/**
*     @Role        Get User By ID
*     @EndPoint    /api/user/:id
*     @method      Get
*     @access      Protected (only account owner or admin)
*/
const getUserById = asyncHandler(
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
);

/**
*     @Role        Update User
*     @EndPoint    /api/user/:id
*     @method      Put
*     @access      Protected (only account owner or admin)
*/
const updateUser = asyncHandler(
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
);

/**
*     @Role        Delete User
*     @EndPoint    /api/user/:id
*     @method      Delete
*     @access      Protected (only account owner or admin)
*/
const deleteUser = asyncHandler(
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
);

//Export Route Handlers
module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};