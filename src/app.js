const express = require("express");
const { connectDB } = require("./config/database");
require("dotenv").config();
const app = express();
const port = process.env.port;

connectDB()
  .then(() => {
    console.log("Database connection established....");
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  })
  .catch((e) => console.log(e));
