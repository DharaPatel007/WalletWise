import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";

// Get dashboard data
export const getDashboardData = async (req, res) => {
  try {
    const userId = req.user._id;

    const transactions = await Transaction.find({ userId });

    // Total spent today
    const today = new Date();
    today.setHours(0,0,0,0);
    const spentToday = transactions
      .filter(txn => new Date(txn.date) >= today)
      .reduce((sum, txn) => sum + txn.amount, 0);

    // Total spent this month
    const startMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const spentMonth = transactions
      .filter(txn => new Date(txn.date) >= startMonth)
      .reduce((sum, txn) => sum + txn.amount, 0);

    // Budget info
    const budget = await Budget.findOne({ userId });

    const remainingBudget = budget ? budget.amount - spentMonth : 0;

    // Simple category-wise totals
    const categoryTotals = {};
    transactions.forEach(txn => {
      if (!categoryTotals[txn.category]) categoryTotals[txn.category] = 0;
      categoryTotals[txn.category] += txn.amount;
    });

    // Simple forecasting (average daily spending * remaining days)
    let predictedSpending = 0;
    if (budget) {
      const daysPassed = today.getDate();
      const totalDays = budget.type === "monthly" ? new Date(today.getFullYear(), today.getMonth()+1, 0).getDate() : 7;
      const avgPerDay = spentMonth / daysPassed;
      const remainingDays = totalDays - daysPassed;
      predictedSpending = avgPerDay * remainingDays;
    }

    res.json({
      spentToday,
      spentMonth,
      remainingBudget,
      categoryTotals,
      predictedSpending
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
