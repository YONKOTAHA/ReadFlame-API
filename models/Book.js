//import mongoose
const mongoose = require("mongoose");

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
        type: mongoose.Schema.type.ObjectId,
        required: true,
        ref: "Author",
    },
    description: {
        type: String,
        trim: true,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    cover: {
        type: String,
        required: true,
        enum: ["Soft cover", "Hard cover"]
    },
}, {
    timestamps: true
});

//Create Book Model
const Book = mongoose.model("Book", BookSchema);

//Export Book Model
module.exports = {
    Book
}