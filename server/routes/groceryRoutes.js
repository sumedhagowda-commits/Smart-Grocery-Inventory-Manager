const express = require("express");

const router = express.Router();

const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  increaseStock,
  decreaseStock,
  getLowStockItems,
  getExpiryItems,
} = require(
  "../controllers/groceryController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

router.post(
  "/",
  protect,
  createItem
);

router.get(
  "/",
  protect,
  getItems
);

router.get(
  "/low-stock",
  protect,
  getLowStockItems
);

router.get(
  "/expiry-alerts",
  protect,
  getExpiryItems
);

router.get(
  "/:id",
  protect,
  getItemById
);

router.put(
  "/:id",
  protect,
  updateItem
);

router.delete(
  "/:id",
  protect,
  deleteItem
);

router.put(
  "/increase/:id",
  protect,
  increaseStock
);

router.put(
  "/decrease/:id",
  protect,
  decreaseStock
);

module.exports = router;