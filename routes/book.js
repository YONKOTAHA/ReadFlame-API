//Import Express JS
const express = require("express");
const router = express.Router();

//Import Async handler
const asyncHandler = require("express-async-handler");

//Import the Book Model
const {Book,
       validateCreateBook,
       validateUpdateBook} = require("../models/Book");

//Import Verify Admin Privilege
const {verifyTokenAndPrivilege} = require("../middlewares/verifyToken");

//Routes

/**
*     @Role        Get All Books
*     @EndPoint    /api/books
*     @method      Get
*     @access      Public
*/
router.get("/" , asyncHandler(
    async (req,res) => {
        //Finding Book List
        const {minPrice, maxPrice} = req.query;
        let BookList
        if(minPrice && maxPrice){
            BookList =  await Book.find({price : {$gte: minPrice, $lte: maxPrice}}).populate("author");
            res.status(200).json(BookList);
        }
        else{
            BookList = await Book.find().populate("author");
             res.status(200).json(BookList);
        }
       
       
    }
));

/**
*     @Role        Get Book By id
*     @EndPoint    /api/books/:id
*     @method      Get
*     @access      Public
*/
router.get("/:id", asyncHandler(
    async (req,res) => {
        const book = await Book.findById(req.params.id).populate("author");
        if(book){
            res.status(200).json(book);
        }
        else{
            res.status(404).json({message: "Book not found!"});
        }
    }
));

/**
*     @Role        Create New Book
*     @EndPoint    /api/books
*     @method      Post
*     @access      Protected (only admin)
*/
router.post("/" ,verifyTokenAndPrivilege, asyncHandler(
    async (req,res) => {
        //input validation
        const {error} = validateCreateBook(req.body);
        if(error){
            res.status(400).json({message: error.details[0].message});
        }
        //Constructing Book object
        const book = new Book(
            {
                title: req.body.title,
                author: req.body.author,
                description: req.body.description,
                price: req.body.price,
                cover: req.body.cover
            }
        );

        const result = await book.save();
        res.status(201).json(result);
    }
));

/**
*     @Role        Update Book
*     @EndPoint    /api/books/:id
*     @method      Put
*     @access      Protected (only admin)
*/
router.put("/:id" ,verifyTokenAndPrivilege, asyncHandler(
    async (req,res) => {
        //input validation
        const {error} = validateUpdateBook(req.body);
        if(error){
            res.status(400).json({message: error.details[0].message});
        }
        //Assign data 
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, {
            $set: {
                title: req.body.title,
                author: req.body.author,
                description: req.body.description,
                price: req.body.price,
                cover: req.body.cover,
            }
        }, {
            new: true
        })
        res.status(200).json(updatedBook);
    }
));

/**
*     @Role        Update Book
*     @EndPoint    /api/books/:id
*     @method      Put
*     @access      Protected (only admin)
*/
router.delete("/:id" ,verifyTokenAndPrivilege, asyncHandler(
    async (req,res) => {
        //check if the book exists
        const book = await Book.findByIdAndDelete(req.params.id);
        if(book){
            res.status(200).json({message: "Book has been deleted!"});
        }
        else{
            res.status(404).json({message: "Book not found!"});
        }
    }
));

//Export the Router
module.exports = router;