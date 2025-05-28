//Import Express JS
const express = require("express");

//Import Connect to DB function
const connectToDb = require("./config/db");

//Import Dotenv
require("dotenv").config();

//Import costume error handler
const {notFound,
       errorHandler} = require("./middlewares/errors");

//Connection DataBase
connectToDb();

//Initialize APP
const app = express();

//Setting the ejs view engine
app.set('view engine', 'ejs');

//Express.json Middleware to help interpret the req.body by express framework
app.use(express.json());

//Routes
app.use("/api/books", require("./routes/book"));
app.use("/api/authors", require("./routes/author"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/user", require("./routes/user"));
app.use("/password", require("./routes/password"));

//Error handler middlewares
app.use(notFound);
app.use(errorHandler);

//Starting the server
PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running in ${process.env.NODE_ENV} on port ${PORT}`));