/**
 * Result Routes Module
 *
 * ADMIN and TEACHER can prepare and review Results.
 *
 * PARENT:
 * - may view only published Results belonging to linked children.
 * - cannot generate, refresh or publish Results.
 *
 * Publishing remains restricted to ADMIN because publishing turns
 * a draft academic record into an official report.
 */

import express from
    "express";

import {
    generateResult,
    getResultById,
    getResults,
    publishResult,
} from "./result.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";

const router =
    express.Router();


// Returns role-restricted Result records.
router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER",
        "PARENT"
    ),
    getResults
);


// Generates or refreshes a Result.
// Parents must never access this operation.
router.post(
    "/generate",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    generateResult
);


// Returns one role-restricted detailed Result.
router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER",
        "PARENT"
    ),
    getResultById
);


// Publishes an official Result.
// Publishing remains Administrator-only.
router.post(
    "/:id/publish",
    authenticate,
    authorize(
        "ADMIN"
    ),
    publishResult
);


export default router;