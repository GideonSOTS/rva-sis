import express from "express";
import { 
    checkAuth,
    registerUser,
    loginUser
} from "./auth.controller.js";
import { authenticate } from "../../middleware/authenticate.js";

const router = express.Router();

router.get("/", checkAuth);
router.post("/register", registerUser);
router.post("/login", loginUser)
router.get("/me", authenticate, (req, res) => {
    res.json(req.user);
});


export default router;
