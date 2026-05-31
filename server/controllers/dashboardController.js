const GroceryItem = require(
  "../models/GroceryItem"
);

exports.getDashboardSummary =
  async (req, res) => {
    try {

      const items =
        await GroceryItem.find({
          user: req.user._id,
        });

      const totalItems =
        items.length;

      const totalQuantity =
        items.reduce(
          (sum, item) =>
            sum + item.quantity,
          0
        );

      const lowStock =
        items.filter(
          (item) =>
            item.quantity <= item.minStock
        ).length;

      const today = new Date();

      const sevenDays =
        new Date();

      sevenDays.setDate(
        today.getDate() + 7
      );

      const expiringSoon =
        items.filter((item) => {
          return (
            item.expiryDate &&
            new Date(
              item.expiryDate
            ) <= sevenDays
          );
        }).length;

      res.json({
        totalItems,
        totalQuantity,
        lowStock,
        expiringSoon,
      });

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };