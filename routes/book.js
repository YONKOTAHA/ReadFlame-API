//Import Express JS
const express = require("express");
const router = express.Router();

//Import Joi 
const Joi = require('joi');

//Array of books
const books = [
    {
        id: 1, 
        title: "Harry potter",
        author: "JK Rowlling",
        description: "A fantasy series that shows a magic hidden world",
        price: 100, 
        cover: "soft cover"
    },
    {
        id: 2, 
        title: "wonder",
        author: "RJ Palacio",
        description: "shows how hard it was for a child with different genetics to integrate",
        price: 100, 
        cover: "soft cover"
    },
]

//Routes
/**
*     @Role        Get All Books
*     @EndPoint    /api/books
*     @method      Get
*     @access      Public
*/
router.get("/" , (req,res) => {
    res.status(200).json(books);
})

/**
*     @Role        Get Book By id
*     @EndPoint    /api/books/:id
*     @method      Get
*     @access      Public
*/
router.get("/:id" , (req,res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if(book){
        res.status(200).json(book);
    }
    else{
        res.status(404).json({ message: "Book not found" });
    }
})

/**
*     @Role        Create New Book
*     @EndPoint    /api/books
*     @method      Post
*     @access      Public
*/
router.post("/" , (req,res) => {
    //Input validation
    const {error} = validateCreateBook(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    //Assigning from req.body
    const book = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        description: req.body.description,
        price: req.body.price,
        cover: req.body.cover
    }
    //Book creation
    books.push(book);
    res.status(201).json(book);
})

/**
*     @Role        Update Book
*     @EndPoint    /api/books/:id
*     @method      Put
*     @access      Public
*/
router.put("/:id" , (req,res) => {
    //input Validation 
    const {error} = validateUpdateBook(req.boy);
    if(error){
        return res.status(400).json({message : error.details[0].message});
    }
    //Check if the book exists
    const book = books.find(bk => bk.id === parseInt(req.params.id));
    if(book){
        res.status(200).json({message : "book has been updated successfully!"});
    }
    else{
        res.status(404).json({message : "book not found!"});
    }
})

/**
*     @Role        Update Book
*     @EndPoint    /api/books/:id
*     @method      Put
*     @access      Public
*/
router.delete("/:id" , (req, res) => {
    //Check if the boom exists 
    const book = books.find(bk => bk.id === parseInt(req.params.id));
    if(book){
        res.status(200).json({message : "book has been deleted successfully!"});
    }
    else{
        res.status(404).json({message: "book not found"});
    }
})

//Validate Create Book
function validateCreateBook(arg){
     const schema = Joi.object({
        title: Joi.string().trim().min(3).max(50).required(),
        author: Joi.string().trim().min(3).max(50).required(),
        description: Joi.string().trim().min(3).max(600).required(),
        price: Joi.number().min(0).required(),
        cover: Joi.string().trim().required(),
    })

    return schema.validate(arg);
}
//Validate Update Book
function validateUpdateBook(arg){
        const schema = Joi.object({
        title: Joi.string().trim().min(3).max(50),
        author: Joi.string().trim().min(3).max(50),
        description: Joi.string().trim().min(3).max(600),
        price: Joi.number().min(0),
        cover: Joi.string().trim(),
    })

    return schema.validate(arg);
}
//Export the Router
module.exports = router;