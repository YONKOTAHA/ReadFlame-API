//Import Express JS
const express = require("express");

//Import All Routes
const bookAllRoutes = require("./routes/book");
const authorAllRoutes = require("./routes/author");

//Import Mongoose
const mongoose = require("mongoose");

//Import Dotenv
const dotenv = require("dotenv");
dotenv.config();

//Connection DataBase
mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log("Connected to mongodb"))
        .catch((error) => console.log("connection failed to mongodb", error));

//Initialize APP
const app = express();

//Middlewares Apply
//Express.json to help interpret the req.body by express framework
app.use(express.json());

//Routes
app.use("/api/books", bookAllRoutes);
app.use("/api/authors", authorAllRoutes);

//Starting the server
PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running in ${process.env.NODE_ENV} on port ${PORT}`));