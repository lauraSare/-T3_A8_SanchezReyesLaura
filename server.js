const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

app.use(express.static("public"));

app.get("/datos", (req, res) => {
    res.json({
        nombre: "Laura",
        carrera: "Ingeniería en Sistemas",
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});



