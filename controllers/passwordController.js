//Import Async handler
const asyncHandler = require("express-async-handler");

//Import Bcrypt Js
const bcrypt = require("bcryptjs");

//Import User Model
const {User,
       validateUpdateUser} = require("../models/User");

/**
*     @Role        Get forgot password view
*     @EndPoint    /password/forgot-password
*     @method      Get
*     @access      Protected (only admin)
*/
const getForgotPasswordView = asyncHandler((req,res) => {
    res.render("forgot-password");
});

//Export the Route handler
module.exports = {
    getForgotPasswordView,
};