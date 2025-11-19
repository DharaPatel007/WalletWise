// backend/src/controllers/forecastController.js
import Transaction from "../models/Transaction.js";

// Simple AI-lite forecasting: predicts next month's spending per category
export const getForecast = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch user's transactions
    const transactions = await Transaction.find({ userId });

    if (!transactions.length) return res.json({ message: "No transactions found", forecast: {} });

    // Aggregate spending per category
    const categoryTotals = {};
    transactions.forEach(txn => {
      if (txn.type === "expense") {
        categoryTotals[txn.category] = (categoryTotals[txn.category] || 0) + txn.amount;
      }
    });

    // Simple forecast: average of last N months (here we just use all data)
    const forecast = {};
    for (let category in categoryTotals) {
      // Basic linear projection: increase 10% for next month
      forecast[category] = parseFloat((categoryTotals[category] * 1.1).toFixed(2));
    }

    res.json({ forecast });

  } catch (err) {
    console.error("Forecast error:", err.message);
    res.status(500).json({ message: err.message });
  }
};
