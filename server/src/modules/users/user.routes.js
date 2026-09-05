
 /* System User Routes
 *
 * Exposes administrator-only account management endpoints.
 *
 * System user listing and creation are intentionally unavailable
 * to Teacher and Parent accounts.
 */

import express from
    "express";

import {
    createUserAccount,
    getUsers,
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


router.post(
    "/",
    authenticate,
    authorize(
        "ADMIN"
    ),
    createUserAccount
);


export default router;
