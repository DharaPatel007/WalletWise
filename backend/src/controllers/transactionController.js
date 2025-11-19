import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";
import { updateUserScore } from "./leaderBoardController.js";
import { createNotification } from "./notificationController.js";

// Add Transaction
export const addTransaction = async (req, res) => {
  try {
    const txn = await Transaction.create({ ...req.body, userId: req.user._id });

    // Update leaderboard
    await updateUserScore(req.user._id);

    // Check monthly budget alerts
    const budget = await Budget.findOne({ userId: req.user._id });
    if (budget && budget.type === "monthly" && (budget.spent + txn.amount) > budget.amount) {
      await createNotification(req.user._id, "budget_alert", "You exceeded your monthly budget!");
    }

    res.json(txn);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Transactions
export const getTransactions = async (req, res) => {
  try {
    const txns = await Transaction.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(txns);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Transaction
export const updateTransaction = async (req, res) => {
  try {
    const txn = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!txn) return res.status(404).json({ message: "Transaction not found" });

    // Update leaderboard
    await updateUserScore(req.user._id);

    // Re-check budget alerts
    const budget = await Budget.findOne({ userId: req.user._id });
    if (budget && budget.type === "monthly" && (budget.spent + txn.amount) > budget.amount) {
      await createNotification(req.user._id, "budget_alert", "You exceeded your monthly budget!");
    }

    res.json(txn);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Transaction
export const deleteTransaction = async (req, res) => {
  try {
    const txn = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!txn) return res.status(404).json({ message: "Transaction not found" });

    // Update leaderboard
    await updateUserScore(req.user._id);

    res.json({ message: "Transaction deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
