/**
 * Class Routes Module
 *
 * Defines all HTTP endpoints related to Classes.
 *
 * Reading Classes is available to ADMIN and TEACHERS because
 * classes are required throughout the SIS.
 *
 * Creating, editing, archiving and restoring Classes are
 * administrative operations.
 */

import express from "express";

import {
    getClasses,
    getClassById,
    createClass,
    updateClass,
    updateClassStatus,
} from "./class.controller.js";

import {
   assignSubjectToClass,
   getClassSubjects,
   removeSubjectFromClass
} from "./class-subject.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";


import {
    authorize,
} from "../../middleware/authorize.js";


const router =
    express.Router();



// Get all classes
router.get(
    "/",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getClasses
);

// Get subjects assigned to a class
router.get(
    "/:id/subjects",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getClassSubjects
);



// Assign subject to class
router.post(
    "/:id/subjects",
    authenticate,
    authorize(
        "ADMIN"
    ),
    assignSubjectToClass
);



// Remove subject from class
router.delete(
    "/:id/subjects/:subjectId",
    authenticate,
    authorize(
        "ADMIN"
    ),
    removeSubjectFromClass
);


// Get single class
router.get(
    "/:id",
    authenticate,
    authorize(
        "ADMIN",
        "TEACHER"
    ),
    getClassById
);



// Create class
router.post(
    "/",
    authenticate,
    authorize(
        "ADMIN"
    ),
    createClass
);



// Update class
router.patch(
    "/:id",
    authenticate,
    authorize(
        "ADMIN"
    ),
    updateClass
);



// Archive / Restore class
router.patch(
    "/:id/status",
    authenticate,
    authorize(
        "ADMIN"
    ),
    updateClassStatus
);



export default router;
