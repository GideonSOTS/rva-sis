import express from "express";
import { checkAuth } from "./auth.controller.js";
import { registerUser } from "./auth.controller.js";
const router = express.Router();

router.get("/", checkAuth);
router.post("/register", registerUser);

export default router;
