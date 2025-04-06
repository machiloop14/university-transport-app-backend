const express = require("express");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/auth");
const tripRoutes = require("./routes/trip");
const mongoose = require("mongoose");
const errorHandler = require("./middlewares/errorHandler");
// const isAuth = require("./middlewares/isAuth");
const app = express();
require("dotenv").config();

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type",
    "Authorization"
  );
  next();
});

app.use("/auth", authRoutes);
app.use("/trip", tripRoutes);
// app.get("/protected-route", isAuth, (req, res) => {
//   res.status(200).json({ message: "You have access to this protected route!" });
// });

//must come last
app.use(errorHandler);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connection successful");
    app.listen(8080);
  })
  .catch((error) => console.log(error));
