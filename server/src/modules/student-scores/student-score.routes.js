/**
 * Student Score Routes Module
 *
 * This module connects Student Score API URLs to their controllers.
 *
 * ADMIN and TEACHER users can currently:
 * - enter scores
 * - enter scores in bulk
 * - view scores
 * - edit scores
 *
 * Important:
 * /bulk must appear before /:id so Express does not interpret
 * "bulk" as if it were a score ID.
 */

import express from "express";

import {
    createBulkStudentScores,
    createStudentScore,
    getStudentScoreById,
    getStudentScores,
    updateStudentScore,
} from "./student-score.controller.js";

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
    getStudentScores
);

router.post(
    "/bulk",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    createBulkStudentScores
);

router.post(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    createStudentScore
);

router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getStudentScoreById
);

router.patch(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    updateStudentScore
);

export default router;
