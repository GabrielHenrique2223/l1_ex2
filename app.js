const express = require("express");

const app = express();

app.set("view engine", "ejs");
app.set("views", "./app/views");

app.use(express.urlencoded({ extended: true }));

const router = require("./app/routes/router");

app.use("/", router);

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});