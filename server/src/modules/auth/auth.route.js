/**
 * Authentication Routes
 *
 * Public:
 * - authentication health check
 * - parent registration
 * - login
 *
 * Protected:
 * - administrator system-user creation
 * - current user
 * - logout
 */

import express from "express";

import {
    rateLimit,
} from "express-rate-limit";

import {
    checkAuth,
    registerUser,
    registerParent,
    loginUser,
    logoutUser,
} from "./auth.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();


// Protects login against password-guessing attacks.
const loginLimiter =
    rateLimit({
        windowMs:
            15 *
            60 *
            1000,

        limit:
            10,

        standardHeaders:
            "draft-8",

        legacyHeaders:
            false,

        skipSuccessfulRequests:
            true,

        message: {
            message:
                "Too many unsuccessful login attempts. Please try again later.",
        },
    });


// Protects public Parent registration against automated abuse.
const parentRegistrationLimiter =
    rateLimit({
        windowMs:
            60 *
            60 *
            1000,

        limit:
            10,

        standardHeaders:
            "draft-8",

        legacyHeaders:
            false,

        message: {
            message:
                "Too many registration attempts. Please try again later.",
        },
    });


// Returns authentication module status.
router.get(
    "/",
    checkAuth
);


// Allows Parents to create their own Parent account.
router.post(
    "/register/parent",
    parentRegistrationLimiter,
    registerParent
);


// Allows Administrators to create other system users.
router.post(
    "/register",
    authenticate,
    authorize(
        "ADMIN"
    ),
    registerUser
);


// Authenticates an existing system user.
router.post(
    "/login",
    loginLimiter,
    loginUser
);


// Logs out the authenticated user.
router.post(
    "/logout",
    authenticate,
    logoutUser
);


// Returns the currently authenticated user.
router.get(
    "/me",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER",
        "PARENT"
    ),
    (
        req,
        res
    ) => {
        return res
            .status(200)
            .json(
                req.user
            );
    }
);


export default router;