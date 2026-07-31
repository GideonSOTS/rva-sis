import express from "express";
import { healthCheck } from "../health/health.controllers.js";

const router = express.Router();

router.get("/health", healthCheck); // You have a choice of route

export default router;