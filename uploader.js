//Import Model
const {Book} = require("./models/Book");

//Import data Array 
const {books} = require("./data");

//Import connect To DB function and dotenv
const connectToDb = require("./config/db");
require("dotenv").config();

//Connection to database
connectToDb();

//Upload books function
const uploadBooks = async () => {
    try {
        await Book.insertMany(books);
        console.log("Books Uploaded!");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

//Remove Books 
const clearBooks = async () => {
    try {
        await Book.deleteMany();
        console.log("Books removed!");
    } catch (error) {
        console.log(error);
        process.exit(1);   
    }
}

//Running condition
if(process.argv[2] === "-uploadBooks"){
    uploadBooks();
}
else if(process.argv[2] === "-clearBooks"){
    clearBooks();
}