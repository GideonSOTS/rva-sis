/**
 * Authentication Routes
 *
 * Public routes:
 * - authentication health check
 * - parent registration
 * - login
 *
 * Protected account creation is reserved for administrators.
 */

import express from "express";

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


// Returns authentication module status.
router.get(
    "/",
    checkAuth
);


// Allows parents to create their own parent account.
router.post(
    "/register/parent",
    registerParent
);


// Allows administrators to create other system users.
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
        res.json(
            req.user
        );
    }
);


// Provides an administrator-only test endpoint.
router.get(
    "/admin",
    authenticate,
    authorize(
        "ADMIN"
    ),
    (
        req,
        res
    ) => {
        res.json({
            message:
                "Welcome Administrator.",
        });
    }
);


// Provides a teacher-only test endpoint.
router.get(
    "/teacher",
    authenticate,
    authorize(
        "TEACHER"
    ),
    (
        req,
        res
    ) => {
        res.json({
            message:
                "Welcome Teacher.",
        });
    }
);


// Provides a parent-only test endpoint.
router.get(
    "/parent",
    authenticate,
    authorize(
        "PARENT"
    ),
    (
        req,
        res
    ) => {
        res.json({
            message:
                "Welcome Parent.",
        });
    }
);


export default router;
