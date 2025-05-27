//Import Mongoose
const mongoose = require("mongoose");

//Import Joi
const Joi = require("joi");

//Import JWT
const jwt = require("jsonwebtoken");

//Creating User schema
const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 50,
        unique: true,
    },
    userName: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50,
        unique: true,
    },
    passWord: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
}, {timestamps: true});

//Generate Token Function
UserSchema.methods.generateToken = function (){
    return jwt.sign({id: this._id, isAdmin: this.isAdmin}, process.env.JWT_SECRET_KEY);
}

//Creating User Model
const User = mongoose.model("User", UserSchema);

//Validate Register User
function validateRegisterUser(arg){
    const schema = Joi.object({
        email: Joi.string().trim().min(5).max(50).required().email(),
        userName: Joi.string().trim().min(2).max(50).required(),
        passWord: Joi.string().trim().min(5).required(),
    });
    return schema.validate(arg);
}

//Validate Login User
function validateLoginUser(arg){
    const schema = Joi.object({
        email: Joi.string().trim().min(5).max(50).required().email(),
        passWord: Joi.string().trim().min(5).required(),
    });
    return schema.validate(arg);
}

//Validate Update User
function validateUpdateUser(arg){
    const schema = Joi.object({
        email: Joi.string().trim().min(5).max(50).email(),
        userName: Joi.string().trim().min(2).max(50),
        passWord: Joi.string().trim().min(5),
    });
    return schema.validate(arg);
}

//Export module
module.exports = {
    User,
    validateRegisterUser,
    validateLoginUser,
    validateUpdateUser
}