const express = require("express");
const path = require("path");

const app = express();

// IMPORTANT: absolute correct path
const publicPath = path.join(__dirname, "public");

console.log("Serving static from:", publicPath);

app.use(express.static(publicPath));

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});