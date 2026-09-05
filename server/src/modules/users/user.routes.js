/**
 * System User Routes
 *
 * Exposes administrator-only endpoints for system-account management.
 *
 * Teachers and Parents cannot list, create, inspect, or edit system users.
 */

import express from "express";

import {
    createUserAccount,
    getUser,
    getUsers,
    updateUserAccount,
} from "./user.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();


router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN"
    ),
    getUsers
);


router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN"
    ),
    getUser
);


router.post(
    "/",
    authenticate,
    authorize(
        "ADMIN"
    ),
    createUserAccount
);


router.patch(
    "/:id",
    authenticate,
    authorize(
        "ADMIN"
    ),
    updateUserAccount
);


export default router;
