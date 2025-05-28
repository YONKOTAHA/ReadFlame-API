//import Express JS
const express = require("express");
const router = express.Router();

//Import Async handler
const asyncHandler = require("express-async-handler");

//Import Author Model
const {Author,
       validateCreateAuthor,
       validateUpdateAuthor} = require("../models/Author");

//Import verify Admin Privilege
const {verifyTokenAndIsAdmin} = require("../middlewares/verifyToken");

//Routes

/**
*     @Role        Get All Authors
*     @EndPoint    /api/authors
*     @method      Get
*     @access      Public
*/
router.get("/" , asyncHandler(
    async (req,res) => {
      //Finding Author List and Pagination
      const {pageNumber, authorsPerPage} = req.query;
      const AuthorList = await Author.find()
                                     .skip((pageNumber - 1) * authorsPerPage)
                                     .limit(authorsPerPage)
                                     .sort({firstName: 1});
      res.status(200).json(AuthorList);
}
));

/**
*     @Role        Get Author By id
*     @EndPoint    /api/authors/:id
*     @method      Get
*     @access      Public
*/
router.get("/:id" , asyncHandler(
    async (req,res) => {
        const author = await Author.findById(req.params.id);
        if(author){
            res.status(200).json(author);
        }
        else{
            res.status(404).json({message: "Author not found"});
        }
}
));

/**
*     @Role        Create New Author
*     @EndPoint    /api/authors
*     @method      Post
*     @access      Protected (only admin)
*/
router.post("/" ,verifyTokenAndIsAdmin, asyncHandler(
    async (req,res) => {
    //input Validation
    const {error} = validateCreateAuthor(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    //Constructing author object 
    const author = new Author(
        {
           firstName: req.body.firstName,
           lastName: req.body.lastName,
           nationality: req.body.nationality,
           image: req.body.image
        }
    );
    const result = await author.save();  
    res.status(201).json(result);
}
));

/**
*     @Role        Update Author
*     @EndPoint    /api/authors/:id
*     @method      Put
*     @access      Protected (only admin)
*/
router.put("/:id" ,verifyTokenAndIsAdmin, asyncHandler(
   async (req,res) => {
   //input validation
   const {error} = validateUpdateAuthor(req.body);
   if(error){
      return res.status(400).json({message : error.details[0].message});
   }
  //Assign data
  const updatedAuthor = await Author.findByIdAndUpdate(req.params.id, {
       $set: {
          firstName: req.body.firstName,
          lastName: req.body.lastName,
          nationality: req.body.nationality,
          image: req.body.image,
        }
   }, { new: true });
   res.status(200).json(updatedAuthor);
}
));

/**
*     @Role        Delete Author
*     @EndPoint    /api/authors/:id
*     @method      Delete
*     @access      Protected (only admin)
*/
router.delete("/:id" ,verifyTokenAndIsAdmin, asyncHandler(
    async (req,res) => {
    //checking if the author exists
    const author = await Author.findByIdAndDelete(req.params.id);
    if(author){
        res.status(200).json({message: "Author has been deleted!"});
    }
    else{
        res.status(404).json({message: "Author not found!"});
    }
}
));

module.exports = router;