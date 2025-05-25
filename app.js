//Import Express JS
const express = require("express");
const bookAllRoutes = require("./routes/book");
const authorAllRoutes = require("./routes/author");
const mongoose = require("mongoose");

//Connection DataBase
mongoose.connect("mongodb://localhost/ReadFlame")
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
PORT = "5000";
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));