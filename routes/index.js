const router = require("express").Router();
const userRouter = require("./users");
const clothingItems = require("./clothingItems");
const { createUser, login } = require("../controllers/users");
const { NOT_FOUND } = require("../utils/errors");

// El registro y el inicio de sesion son publicos: todavia no existe un JWT.
router.post("/signup", createUser);
router.post("/signin", login);

router.use("/users", userRouter);
router.use("/items", clothingItems);

// Se coloca al final para responder 404 a rutas que no existen.
router.use((req, res) => {
  res.status(NOT_FOUND).send({ message: "Requested resource not found" });
});

module.exports = router;
