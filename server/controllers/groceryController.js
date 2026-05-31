const GroceryItem = require("../models/GroceryItem");


// CREATE ITEM
exports.createItem = async (req, res) => {
  try {
    const item = await GroceryItem.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL ITEMS
exports.getItems = async (req, res) => {
  try {
    const items = await GroceryItem.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET SINGLE ITEM
exports.getItemById = async (req, res) => {
  try {
    const item = await GroceryItem.findById(
      req.params.id
    );

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// UPDATE ITEM
exports.updateItem = async (req, res) => {
  try {
    const item = await GroceryItem.findById(
      req.params.id
    );

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    item.itemName =
      req.body.itemName || item.itemName;

    item.category =
      req.body.category || item.category;

    item.quantity =
      req.body.quantity || item.quantity;

    item.unit =
      req.body.unit || item.unit;

    item.minStock =
      req.body.minStock || item.minStock;

    item.expiryDate =
      req.body.expiryDate ||
      item.expiryDate;

    const updatedItem =
      await item.save();

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE ITEM
exports.deleteItem = async (req, res) => {
  try {
    const item = await GroceryItem.findById(
      req.params.id
    );

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    await item.deleteOne();

    res.json({
      message: "Item deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// INCREASE STOCK

exports.increaseStock = async (
  req,
  res
) => {
  try {
    const item = await GroceryItem.findById(
      req.params.id
    );

    item.quantity += Number(
      req.body.amount
    );

    await item.save();

    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DECREASE STOCK

exports.decreaseStock = async (
  req,
  res
) => {
  try {
    const item = await GroceryItem.findById(
      req.params.id
    );

    item.quantity -= Number(
      req.body.amount
    );

    if (item.quantity < 0)
      item.quantity = 0;

    await item.save();

    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// LOW STOCK ALERT

exports.getLowStockItems =
  async (req, res) => {
    try {
      const items =
        await GroceryItem.find({
          user: req.user._id,
        });

      const lowStock =
        items.filter(
          (item) =>
            item.quantity <= item.minStock
        );

      res.json(lowStock);

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

// EXPIRY ALERT

exports.getExpiryItems =
  async (req, res) => {
    try {
      const today = new Date();

      const sevenDays =
        new Date();

      sevenDays.setDate(
        today.getDate() + 7
      );

      const items =
        await GroceryItem.find({
          user: req.user._id,
        });

      const expiring =
        items.filter((item) => {
          return (
            item.expiryDate &&
            new Date(
              item.expiryDate
            ) <= sevenDays
          );
        });

      res.json(expiring);

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };