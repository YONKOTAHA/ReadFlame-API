//import Express JS
const express = require("express");
const router = express.Router();

//Import Route Handlers
const {getAllAuthors,
       getAuthorById,
       createNewAuthor,
       updateAuthor,
       deleteAuthor} = require("../controllers/authorController");

const {deleteAuthorBooks} = require("../controllers/bookController");

//Import verify Admin Privilege
const {verifyTokenAndIsAdmin} = require("../middlewares/verifyToken");

//Route : api/authors End Point
router.route("/").get(getAllAuthors)
                 .post(verifyTokenAndIsAdmin, createNewAuthor);

//Route : api/authors/:id End Point
router.route("/:id").get(getAuthorById)
                    .put(verifyTokenAndIsAdmin, updateAuthor)
                    .delete(verifyTokenAndIsAdmin, deleteAuthor, deleteAuthorBooks);

//Export the Router
module.exports = router;