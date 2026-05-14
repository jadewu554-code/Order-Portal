const path = require("path");
const express = require("express");
const app = express();
const port = 5000;

app.use("/", express.static(path.join(__dirname, "public-1.0"), {
  index: "pb__index-1.0.html"
}));

app.use("/en", express.static(path.join(__dirname, "public-1.0"), {
  index: "pb__index-1.0.html"
}));

app.use("/tr", express.static(path.join(__dirname, "public-1.1"), {
  index: "pb__index-1.1.html"
}) )

app.listen(port, () => {
  console.log(`Server is working on port ${port}.`)
});