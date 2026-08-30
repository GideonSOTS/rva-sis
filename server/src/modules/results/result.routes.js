/**
 * Result Routes Module
 *
 * ADMIN and TEACHER can prepare and review results.
 *
 * Publishing is restricted to ADMIN for now because publishing turns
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


router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getResults
);


router.post(
    "/generate",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    generateResult
);


router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getResultById
);


router.post(
    "/:id/publish",
    authenticate,
    authorize(
        "ADMIN"
    ),
    publishResult
);


export default router;
