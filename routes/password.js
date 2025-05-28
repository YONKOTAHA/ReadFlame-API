//Import Express Js
const express = require("express");
const router = express.Router();

//Import Password Controller
const {getForgotPasswordView} = require("../controllers/passwordController");

//Route /password/forgot-password
router.route("/forgot-password").get(getForgotPasswordView);

//Export the router
module.exports = router;