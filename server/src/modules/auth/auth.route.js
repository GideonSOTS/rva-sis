import express from "express";
import { 
    checkAuth,
    registerUser,
    loginUser
} from "./auth.controller.js";

const router = express.Router();

router.get("/", checkAuth);
router.post("/register", registerUser);
router.post("/login", loginUser)

export default router;
