//Import Express JS
const express = require("express");
const router = express.Router();

//Import Route handlers
const {getAllBooks,
       getBookById,
       createNewBook,
       updateBook,
       deleteBook} = require("../controllers/bookController");

//Import Verify Admin Privilege
const {verifyTokenAndIsAdmin} = require("../middlewares/verifyToken");

//Route : api/books End Point
router.route("/").get(getAllBooks)
                 .post(verifyTokenAndIsAdmin, createNewBook);

//Route : api/books/:id End Point
router.route("/:id").get(getBookById)
                    .put(verifyTokenAndIsAdmin, updateBook)
                    .delete(verifyTokenAndIsAdmin, deleteBook);

//Export the Router
module.exports = router;