const express = require("express");
const router = express.Router();

const {
    addMenuItem,
    getMenuItems,
    updateMenuItem,
    deleteMenuItem
} = require("../controllers/menuController");

// POST - Add food item
router.post("/", addMenuItem);

// GET - Get all food items
router.get("/", getMenuItems);

// PUT - Update food item
router.put("/:id", updateMenuItem);

// DELETE - Delete food item
router.delete("/:id", deleteMenuItem);

module.exports = router;s