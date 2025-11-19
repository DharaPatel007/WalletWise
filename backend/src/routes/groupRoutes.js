// backend/src/routes/forecastRoutes.js
import express from "express";
import { getForecast } from "../controllers/forecastController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get forecast for logged-in user
router.get("/", protect, getForecast);

export default router;
