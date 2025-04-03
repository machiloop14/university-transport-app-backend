const express = require("express");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/auth");
const mongoose = require("mongoose");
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

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connection successful");
    app.listen(8080);
  })
  .catch((error) => console.log(error));
