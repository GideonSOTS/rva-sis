/**
 * Teacher Assignment Routes
 *
 * ADMIN:
 * - views all assignments
 * - creates assignments
 * - removes assignments
 *
 * TEACHER:
 * - may view only their own assignment records
 */

import express from "express";

import {
    createTeacherAssignment,
    getMyTeacherAssignments,
    getTeacherAssignments,
    removeTeacherAssignment,
} from "./teacher-assignment.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();


// Returns assignments belonging only to the signed-in Teacher.
router.get(
    "/me",
    authenticate,
    authorize(
        "TEACHER"
    ),
    getMyTeacherAssignments
);


// Returns all Teacher ↔ Class assignments.
router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN"
    ),
    getTeacherAssignments
);


// Creates a new Teacher ↔ Class assignment.
router.post(
    "/",
    authenticate,
    authorize(
        "ADMIN"
    ),
    createTeacherAssignment
);


// Removes one Teacher ↔ Class assignment.
router.delete(
    "/:id",
    authenticate,
    authorize(
        "ADMIN"
    ),
    removeTeacherAssignment
);


export default router;
