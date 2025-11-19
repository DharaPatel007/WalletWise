
import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  monthlyBudget: { type: Number, default: 0 },
  weeklyBudget: { type: Number, default: 0 },
  spent: { type: Number, default: 0 },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date }
});

export default mongoose.model("Budget", budgetSchema);
