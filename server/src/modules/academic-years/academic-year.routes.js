/**
 * Academic Year Routes Module
 *
 * Reading Academic Years is available to ADMIN and TEACHER because
 * academic context is needed throughout the SIS.
 *
 * Creating, editing, archiving and changing the current year are
 * administrative operations and therefore ADMIN-only.
 */

import express from
    "express";

import {
    createAcademicYear,
    getAcademicYearById,
    getAcademicYears,
    makeAcademicYearCurrent,
    updateAcademicYear,
    updateAcademicYearStatus,
} from "./academic-year.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";

const router =
    express.Router();


// Returns the list of academic years available to authenticated academic users.
router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getAcademicYears
);


// Creates a new academic year.
router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createAcademicYear
);


// Retrieves one academic year and its terms.
router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getAcademicYearById
);


// Updates the academic year's name or dates.
router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateAcademicYear
);


// Makes one academic year the current operating year.
router.patch(
    "/:id/current",
    authenticate,
    authorize("ADMIN"),
    makeAcademicYearCurrent
);


// Archives or restores one academic year.
router.patch(
    "/:id/status",
    authenticate,
    authorize("ADMIN"),
    updateAcademicYearStatus
);


export default router;
