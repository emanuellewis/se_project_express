const router = require("express").Router();
const auth = require("../middlewares/auth");
const {
  createItem,
  getItem,
  deleteItem,
  likeItem,
  unlikeItem,
} = require("../controllers/clothingItems");

// GET /items es publico; cualquier visitante puede ver las prendas.
router.get("/", getItem);

// Las acciones que cambian la base de datos requieren un token JWT.
router.post("/", auth, createItem);
router.delete("/:itemId", auth, deleteItem);
router.put("/:itemId/likes", auth, likeItem);
router.delete("/:itemId/likes", auth, unlikeItem);

module.exports = router;
