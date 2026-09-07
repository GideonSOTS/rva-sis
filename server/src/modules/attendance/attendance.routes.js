/**
 * Attendance Routes
 *
 * Defines role-specific Attendance endpoints.
 *
 * ADMIN:
 * - daily roster
 * - arrival
 * - departure
 *
 * TEACHER:
 * - restricted daily roster
 * - classroom confirmation
 *
 * PARENT:
 * - today's Attendance status for linked children
 */

import express from
    "express";

import {
    getMyChildrenAttendance,
    getTodayAttendance,
    recordArrival,
    recordDeparture,
    recordInClass,
} from "./attendance.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();


// Returns today's staff Attendance roster.
router.get(
    "/today",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getTodayAttendance
);


// Returns today's Attendance status for the signed-in Parent's children.
router.get(
    "/my-children/today",
    authenticate,
    authorize(
        "PARENT"
    ),
    getMyChildrenAttendance
);


// Records school arrival.
router.post(
    "/:enrollmentId/arrive",
    authenticate,
    authorize(
        "ADMIN"
    ),
    recordArrival
);


// Records classroom presence.
router.post(
    "/:enrollmentId/in-class",
    authenticate,
    authorize(
        "TEACHER"
    ),
    recordInClass
);


// Records school departure.
router.post(
    "/:enrollmentId/leave",
    authenticate,
    authorize(
        "ADMIN"
    ),
    recordDeparture
);


export default router;
