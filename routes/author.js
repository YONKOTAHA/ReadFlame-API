//import Express JS
const express = require("express");
const router = express.Router();

//Import Route Handlers
const {getAllAuthors,
       getAuthorById,
       createNewAuthor,
       updateAuthor,
       deleteAuthor} = require("../controllers/authorController");

//Import verify Admin Privilege
const {verifyTokenAndIsAdmin} = require("../middlewares/verifyToken");

//Route : api/authors End Point
router.route("/").get(getAllAuthors)
                 .post(verifyTokenAndIsAdmin, createNewAuthor);

//Route : api/authors/:id End Point
router.route("/:id").get(getAuthorById)
                    .post(verifyTokenAndIsAdmin, createNewAuthor)
                    .put(verifyTokenAndIsAdmin, updateAuthor)
                    .delete(verifyTokenAndIsAdmin, deleteAuthor);

//Export the Router
module.exports = router;