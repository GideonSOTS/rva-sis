/**
 * Term Routes Module
 *
 * ADMIN and TEACHER may read Terms because Term context is needed
 * throughout Scores, Attendance and Results.
 *
 * Only ADMIN may create, edit, archive, restore or change the
 * school's current Term.
 */

import express from
    "express";

import {
    createTerm,
    getTermById,
    getTerms,
    setCurrentTerm,
    updateTerm,
    updateTermStatus,
} from "./term.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";

const router =
    express.Router();


// Returns available Terms.
router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getTerms
);


// Creates a new Term.
router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createTerm
);


// Returns one Term.
router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getTermById
);


// Updates one Term.
router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateTerm
);


// Makes one Term current.
router.patch(
    "/:id/current",
    authenticate,
    authorize("ADMIN"),
    setCurrentTerm
);


// Archives or restores one Term.
router.patch(
    "/:id/status",
    authenticate,
    authorize("ADMIN"),
    updateTermStatus
);


export default router;
