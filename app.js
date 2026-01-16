// import express
const express = require("express");

// create app
const app = express();

// define port
const PORT = 3000;

// basic route
app.get("/", (req, res) => {
  res.sendFile("./views/index.html", { root: __dirname});
});

// start server
app.listen(PORT, () => {
  console.log(`http://localhost:3000/`);
});
