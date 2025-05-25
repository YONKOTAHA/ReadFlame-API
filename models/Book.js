//import mongoose
const mongoose = require("mongoose");

//Import Joi
const Joi = require("joi");

//Creating Book Schema
const BookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Author",
    },
    description: {
        type: String,
        trim: true,
        minlength: 3,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    cover: {
        type: String,
        default: "defaultBook.png"
    },
}, {
    timestamps: true
});

//Create Book Model
const Book = mongoose.model("Book", BookSchema);

//Validate Create Book
function validateCreateBook(arg){
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(50).required(),
        author: Joi.string().required(),
        description: Joi.string().trim().min(3).required(),
        price: Joi.number().min(0).required(),
        cover: Joi.string().trim(),
    })

    return schema.validate(arg);
}

//Validate Update Book
function validateUpdateBook(arg){
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(50),
        author: Joi.string(),
        description: Joi.string().trim().min(3),
        price: Joi.number().min(0),
        cover: Joi.string().trim(),
    })

    return schema.validate(arg);
}

//Export Book Model
module.exports = {
    Book,
    validateCreateBook,
    validateUpdateBook
}