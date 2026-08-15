const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.render("pages/index", {
        resultado: null
    });
});

router.post("/dia", (req, res) => {

    const numero = parseInt(req.body.numero);

    let dia;

    switch (numero) {
        case 1:
            dia = "Domingo";
            break;

        case 2:
            dia = "Segunda-feira";
            break;

        case 3:
            dia = "Terça-feira";
            break;

        case 4:
            dia = "Quarta-feira";
            break;

        case 5:
            dia = "Quinta-feira";
            break;

        case 6:
            dia = "Sexta-feira";
            break;

        case 7:
            dia = "Sábado";
            break;

        default:
            dia = "Valor inválido!";
    }

    res.render("pages/index", {
    resultado: dia
});
});

module.exports = router;