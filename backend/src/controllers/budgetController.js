import Budget from "../models/Budget.js";

// Add or update budget
export const setBudget = async (req, res) => {
  const { amount, type, startDate, endDate } = req.body;

  try {
    // Find existing budget for this type (weekly/monthly)
    let budget = await Budget.findOne({ userId: req.user._id, type });

    if (budget) {
      budget.amount = amount;
      budget.startDate = startDate || budget.startDate;
      budget.endDate = endDate || budget.endDate;
      await budget.save();
    } else {
      budget = await Budget.create({ userId: req.user._id, amount, type, startDate, endDate });
    }

    res.json(budget);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all budgets of a user
export const getBudget = async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.user._id });
    res.json(budgets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
