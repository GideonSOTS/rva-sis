import express from "express";
import { 
    checkAuth,
    registerUser,
    loginUser,
    logoutUser,
} from "./auth.controller.js";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.get("/", checkAuth);
router.post("/register", registerUser);
router.post("/login", loginUser)
router.post(
    "/logout",
    authenticate,
    logoutUser
);

router.get(
    "/me",
    authenticate,
    authorize("ADMIN", "TEACHER", "PARENT"),
    (req, res) => {
        res.json(req.user);
    }
);
router.get(
    "/admin",
    authenticate,
    authorize("ADMIN"),
    (req, res) => {
        res.json({
            message: "Welcome Administrator.",
        });
    }
);

router.get(
    "/teacher",
    authenticate,
    authorize("TEACHER"),
    (req, res) => {
        res.json({
            message: "Welcome Teacher.",
        });
    }
);

router.get(
    "/parent",
    authenticate,
    authorize("PARENT"),
    (req, res) => {
        res.json({
            message: "Welcome Parent.",
        });
    }
);

export default router;
