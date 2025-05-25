//import mongoose
const mongoose = require("mongoose");

//Import joi
const Joi = require("joi");

//creating Author Schema
const AuthorSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50,
    },
    nationality: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 40,
    },
    image: {
        type: String,
        default: "default-avatar.png"
    },
},{
    timestamps: true
});

//Creating Author model
const Author = mongoose.model("Author", AuthorSchema);

//Validate Create author
function validateCreateAuthor(arg){
    const schema = Joi.object({
        firstName: Joi.string().trim().min(3).max(50).required(),
        lastName: Joi.string().trim().min(3).max(50).required(),
        nationality: Joi.string().trim().min(3).max(40).required(),
        image: Joi.string().trim(),
    })

    return schema.validate(arg);
}

//Validate Update Author
function validateUpdateAuthor(arg){
    const schema = Joi.object({
        firstName: Joi.string().trim().min(3).max(50),
        lastName: Joi.string().min(3).max(50),
        nationality: Joi.string().min(3),
        image: Joi.string().trim(),
    })

    return schema.validate(arg);
}

//Exporting the model
module.exports = {
    Author,
    validateCreateAuthor,
    validateUpdateAuthor
}