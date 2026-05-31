const mongoose = require("mongoose");

const groceryItemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    unit: {
      type: String,
      required: true
    },

    minStock: {
      type: Number,
      default: 1
    },

    expiryDate: {
      type: Date
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "GroceryItem",
  groceryItemSchema
);