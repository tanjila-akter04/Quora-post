const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        username:"Tanjila",
        content:"I love coding.I got selected for my 1st internship!",
    },
    {
        username:"Turin",
        content:"Hard work in important to achieve success",
    },
];

app.get("/posts", (req, res) => {
    res.send("serving working well!");
});

app.listen(port, () => {
    console.log("listening on port : 8080");
});