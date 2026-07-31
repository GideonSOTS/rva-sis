import express from "express";
import { healthCheck } from "../controllers/health.controllers.js";
import { optionalHealthCheck } from "../controllers/health.controllers.js";

const router = express.Router();

router.get("/health", optionalHealthCheck); // You have a choice of route

export default router;