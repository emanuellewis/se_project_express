const router = require("express").Router();

// En Index.js hay una "funcion" la cual agrega el "/users" a todo entonces en las rutas que hay aqui no es necesario agreagar esos datos ya quq vienen por default, asi que la ruta "/users" aqui seria solamente "/" por lo mensionado arriba. esto es una manera de reafactorizar el codigo, ese simple detalle evita tener que repetir el "/users" en todas las rutas declaradas

router.get("/", () => console.log("Router GET User"));
router.get("/:userId", () => console.log("Router UserId"));
router.post("/", () => console.log("POST Method"));

module.exports = router;
