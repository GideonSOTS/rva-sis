/**
 * Enrollment Routes Module
 *
 * This module defines the HTTP routes for student enrollment records.
 *
 * Key concepts:
 * - ADMIN can create and modify enrollments.
 * - ADMIN and TEACHER can read enrollment records because teachers need
 *   class rosters for attendance, assessment, and score entry.
 * - Teachers cannot create or change enrollment records.
 */


import express from "express";

import {
    createEnrollment,
    getEnrollmentById,
    getEnrollments,
    updateEnrollmentStatus,
} from "./enrollment.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.get(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getEnrollments
);

router.get(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    getEnrollmentById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createEnrollment
);

router.patch(
    "/:id/status",   // we don't want the API to accidentally allow arbitrary enrollment fields to be modified.
    authenticate,
    authorize("ADMIN"),
    updateEnrollmentStatus
);

export default router;
