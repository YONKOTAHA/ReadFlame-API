//Import Mongoose
const mongoose = require("mongoose");

//Connect Function
function connectToDb(){
    try {
         mongoose.connect(process.env.MONGO_URI);
         console.log("Connected to mongodb");
    } catch (error) {
        console.log("connection failed to mongodb", error);
    }
}

//Export Function
module.exports = connectToDb;