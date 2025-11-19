import mongoose from "mongoose";

const leaderboardSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  score: { type: Number, default: 0 },
  badges: { type: [String], default: [] }
}, { timestamps: true });

export default mongoose.model("Leaderboard", leaderboardSchema);
