/**
 * School Calendar Routes
 *
 * Calendar management is restricted to Administrators.
 */

import express from "express";

import {
    createSchoolCalendarDay,
    deleteSchoolCalendarDay,
    getSchoolCalendarDays,
    updateSchoolCalendarDay,
} from "./school-calendar.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();


// Returns all configured calendar overrides.
router.get(
    "/",
    authenticate,
    authorize("ADMIN"),
    getSchoolCalendarDays
);


// Creates one calendar override.
router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createSchoolCalendarDay
);


// Updates one calendar override.
router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateSchoolCalendarDay
);


// Deletes one calendar override.
router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    deleteSchoolCalendarDay
);


export default router;
