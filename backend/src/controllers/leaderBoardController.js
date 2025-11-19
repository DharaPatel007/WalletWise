import Leaderboard from "../models/LeaderBoard.js";
import Transaction from "../models/Transaction.js";

// Update user's score after a transaction
export const updateUserScore = async (userId) => {
  try {
    const txns = await Transaction.find({ userId });
    let score = 0;

    txns.forEach(txn => {
      if (txn.type === "expense") score -= txn.amount;
      else if (txn.type === "income") score += txn.amount;
    });

    // Assign badges based on score
    let badges = [];
    if (score >= 5000) badges.push("Platinum Saver");
    else if (score >= 2000) badges.push("Gold Saver");
    else if (score >= 1000) badges.push("Silver Saver");
    else badges.push("Bronze Saver");

    // Upsert leaderboard entry
    await Leaderboard.findOneAndUpdate(
      { userId },
      { score, badges },
      { upsert: true, new: true }
    );

  } catch (err) {
    console.error("Error updating leaderboard:", err.message);
  }
};

// Get full leaderboard
export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await Leaderboard.find()
      .populate("userId", "name email") // Show user info
      .sort({ score: -1 });            // Highest score first
    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
