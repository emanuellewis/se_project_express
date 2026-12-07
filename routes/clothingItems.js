const router = require("express").Router();

const {
  createItem,
  getItem,
  updateItem,
  deleteItem,
} = require("../controllers/clothingItems");

// Create
router.post("/", createItem);

// Read
router.get("/", getItem);

// Update
router.put("/:itemId", updateItem);

// Delete
router.delete("/:itemId", deleteItem);

module.exports = router;
