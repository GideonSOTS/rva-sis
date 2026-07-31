import express from "express";
import { healthCheck } from "../controllers/health.controllers.js";
import { optionalHealthCheck } from "../controllers/health.controllers.js";

const router = express.Router();

router.get("/health", optionalHealthCheck);

export default router;