const express = require("express");
const { body, validationResult } = require("express-validator");
const router = express.Router();
router.get("/", (req, res) => {
   res.render("pages/index", {
       erros: null,
       retorno: null,
       valores: {
           idade: ""
       }
   });
});
router.post(
   "/classificar",
   [
       body("idade")
           .notEmpty().withMessage("A idade é obrigatória.")
           .isInt({ min: 0 }).withMessage("Digite uma idade válida.")
   ],
   (req, res) => {
       const erros = validationResult(req);
       if (!erros.isEmpty()) {
           return res.render("pages/index", {
               erros: erros.array(),
               retorno: null,
               valores: {
                   idade: req.body.idade
               }
           });
       }
       let idade = parseInt(req.body.idade);
       let categoria;
       if (idade >= 5 && idade <= 7) {
           categoria = "Infantil A";
       } else if (idade >= 8 && idade <= 10) {
           categoria = "Infantil B";
       } else if (idade >= 11 && idade <= 13) {
           categoria = "Juvenil A";
       } else if (idade >= 14 && idade <= 17) {
           categoria = "Juvenil B";
       } else if (idade >= 18) {
           categoria = "Senior";
       } else {
           categoria = "Idade não classificada";
       }
       let objJson = {
           categoria: categoria
       };
       res.render("pages/index", {
           erros: null,
           retorno: objJson,
           valores: {
               idade: req.body.idade
           }
       });
   }
);
module.exports = router;