import express from "express";
import { setBudget, getBudget } from "../controllers/budgetController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all budgets for user
// POST to add or update a budget
router.route("/").get(protect, getBudget).post(protect, setBudget);

export default router;
