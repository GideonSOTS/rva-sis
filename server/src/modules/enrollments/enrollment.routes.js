/**
 * Enrollment Routes Module
 *
 * Defines Enrollment HTTP routes.
 *
 * ADMIN:
 * - may create, read, and update Enrollment records.
 *
 * TEACHER:
 * - may read Enrollment records, but backend service rules
 *   restrict them to assigned Classes only.
 */

import express from "express";


import {
    createEnrollment,
    getEnrollmentById,
    getEnrollments,
    updateEnrollmentStatus,
} from "./enrollment.controller.js";


import {
    authenticate,
} from "../../middleware/authenticate.js";


import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();


// Returns Enrollment records visible to the authenticated User.
router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getEnrollments
);


// Returns one Enrollment only when the User has permission.
router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getEnrollmentById
);


// Creates a Student Enrollment.
router.post(
    "/",
    authenticate,
    authorize(
        "ADMIN"
    ),
    createEnrollment
);


// Updates Enrollment status without allowing arbitrary field modification.
router.patch(
    "/:id/status",
    authenticate,
    authorize(
        "ADMIN"
    ),
    updateEnrollmentStatus
);


export default router;
