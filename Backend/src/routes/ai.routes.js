import express from "express";
import aiController from "../controllers/ai.controllers.js";
import rateLimiter from "../middleware/rate.middleware.js";

const router = express.Router();

router.post("/get-review",rateLimiter,aiController.getReview);

export default router;