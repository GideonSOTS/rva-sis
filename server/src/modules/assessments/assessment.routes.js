/**
 * Assessment Routes Module
 *
 * Defines HTTP routes for managing Assessments.
 *
 * ADMIN:
 * - may create, view, update, and archive any Assessment.
 *
 * TEACHER:
 * - may create, view, update, and archive Assessments,
 *   but the service layer restricts them to Classes assigned
 *   to that Teacher for the relevant Academic Year and Term.
 */

import express from "express";

import {
    createAssessment,
    deleteAssessment,
    getAssessmentById,
    getAssessments,
    updateAssessment,
} from "./assessment.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();


// Returns Assessments visible to the authenticated User.
router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getAssessments
);


// Returns one Assessment when the authenticated User has access.
router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getAssessmentById
);


// Creates an Assessment.
//
// Teachers are allowed through the route,
// while the service verifies that the Class is assigned to them.
router.post(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    createAssessment
);


// Updates an Assessment.
//
// Teachers may update only Assessments belonging to their
// assigned Classes.
router.patch(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    updateAssessment
);


// Archives an Assessment.
//
// Teachers may archive only Assessments belonging to their
// assigned Classes.
router.delete(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    deleteAssessment
);


export default router;
