import express from "express";
import { getLeaderboard } from "../controllers/leaderBoardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get full leaderboard (protected route)
router.get("/", protect, getLeaderboard);

export default router;
