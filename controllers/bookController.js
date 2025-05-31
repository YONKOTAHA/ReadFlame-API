//Import Async handler
const asyncHandler = require("express-async-handler");

//Import the Book Model
const {Book,
       validateCreateBook,
       validateUpdateBook} = require("../models/Book");

//Route handlers

/**
*     @Role        Get All Books
*     @EndPoint    /api/books
*     @method      Get
*     @access      Public
*/
const getAllBooks =  asyncHandler(
    async (req,res) => {
        //Finding Book List and Price filter
        const {minPrice, maxPrice} = req.query;
        let BookList
        if(minPrice && maxPrice){
            BookList =  await Book.find({price : {$gte: minPrice, $lte: maxPrice}}).populate("author");
            res.status(200).json(BookList);
        }
    }
);

/**
*     @Role        Get Book By id
*     @EndPoint    /api/books/:id
*     @method      Get
*     @access      Public
*/
const getBookById = asyncHandler(
    async (req,res) => {
        const book = await Book.findById(req.params.id).populate("author");
        if(book){
            res.status(200).json(book);
        }
        else{
            res.status(404).json({message: "Book not found!"});
        }
    }
);

/**
*     @Role        Create New Book
*     @EndPoint    /api/books
*     @method      Post
*     @access      Protected (only admin)
*/
const createNewBook = asyncHandler(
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
);

/**
*     @Role        Update Book
*     @EndPoint    /api/books/:id
*     @method      Put
*     @access      Protected (only admin)
*/
const updateBook = asyncHandler(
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
);

/**
*     @Role        Delete Book
*     @EndPoint    /api/books/:id
*     @method      Delete
*     @access      Protected (only admin)
*/
const deleteBook = asyncHandler(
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
);

/**
*     @Role        Delete Books Of deleted Author
*     @EndPoint    /api/authors/:id
*     @method      Delete
*     @access      Protected (only admin)
*/
const deleteAuthorBooks= asyncHandler(
    async (req,res) => {
        //check if the book exists
        const book = await Book.deleteMany({author : req.params.id});
        if(book){
            res.status(200).json({message: "Book has been deleted!"});
        }
        else{
            res.status(404).json({message: "Book not found!"});
        }
    }
);

//Export Router handlers
module.exports = {
    getAllBooks,
    getBookById,
    createNewBook,
    updateBook,
    deleteBook,
    deleteAuthorBooks
};