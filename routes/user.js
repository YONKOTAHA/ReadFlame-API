//Import Express Js
const express = require("express");
const router = express.Router();

//Import Route Handlers
const {getAllUsers
       ,getUserById,
       updateUser,
       deleteUser} = require("../controllers/userController");

//Import the verify token function 
const {verifyTokenAndPrivilege,
       verifyTokenAndIsAdmin} = require("../middlewares/verifyToken");

//Route : api/user End Point
router.get("/", verifyTokenAndIsAdmin, getAllUsers);

//Route : api/user/:id End Point
router.route("/:id").get(verifyTokenAndPrivilege, getUserById)
                    .put(verifyTokenAndPrivilege, updateUser)
                    .delete(verifyTokenAndPrivilege, deleteUser);

//Export the router
module.exports = router;