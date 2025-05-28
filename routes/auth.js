//Import Express JS
const express = require("express");
const router = express.Router();

//Import Route Handlers
const {registerNewUser,
       loginUser} = require("../controllers/authController");

//Route : api/register End Point
router.post("/register", registerNewUser);

//Route : api/login End Point
router.post("/login", loginUser);

//Export Router
module.exports = router;