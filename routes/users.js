const router = require("express").Router();
const { getCurrentUser, updateUser } = require("../controllers/users");
const auth = require("../middlewares/auth");

// index.js agrega el prefijo /users. auth identifica al usuario antes del controlador.
// GET /users/me obtiene el perfil; PATCH /users/me modifica el suyo.
router.get("/me", auth, getCurrentUser);
router.patch("/me", auth, updateUser);

module.exports = router;
