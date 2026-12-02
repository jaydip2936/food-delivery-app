
const express = require("express");
const router = express.Router();

const {
  createFood,
  getFoods,
  getFoodById,
  updateFood,
  deleteFood,
  bulkCreateFoods,
} = require("../controllers/foodController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", getFoods);
router.get("/:id", getFoodById);

router.post("/", protect, adminOnly, createFood);
router.post("/bulk", protect, adminOnly, bulkCreateFoods);

router.put("/:id", protect, adminOnly, updateFood);
router.delete("/:id", protect, adminOnly, deleteFood);

module.exports = router;
