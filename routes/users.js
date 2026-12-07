const router = require("express").Router();
const { getUsers, createUser, getUser } = require("../controllers/users");

// En Index.js hay una "funcion" la cual agrega el "/users" a todo entonces en las rutas que hay aqui no es necesario agreagar esos datos ya que vienen por default, asi que la ruta "/users" aqui seria solamente "/" por lo mensionado arriba. esto es una manera de reafactorizar el codigo, ese simple detalle evita tener que repetir el "/users" en todas las rutas declaradas

router.get("/", getUsers);
router.get("/:userId", getUser);
router.post("/", createUser);

module.exports = router;
