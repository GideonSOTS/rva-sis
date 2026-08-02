import express from "express";
import { checkAuth } from "./auth.controller.js";

const router = express.Router();

router.get("/", checkAuth);

export default router;
