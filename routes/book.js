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
const {verifyTokenAndPrivilege} = require("../middlewares/verifyToken");

//Routes
router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/", verifyTokenAndPrivilege, createNewBook);
router.put("/:id", verifyTokenAndPrivilege, updateBook);
router.delete("/:id" ,verifyTokenAndPrivilege, deleteBook);

//Export the Router
module.exports = router;