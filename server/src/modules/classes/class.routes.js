import express from "express";

import {
    createClass,
    getClasses,
    getClassById,
    updateClass,
} from "./class.controller.js"

import {
    assignSubjectToClass,
    getClassSubjects,
    removeSubjectFromClass
} from "./class-subject.controller.js"

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.get(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getClasses
);

router.post(
    "/:id/subjects",
    authenticate,
    authorize("ADMIN"),
    assignSubjectToClass
);

router.get(
    "/:id/subjects",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getClassSubjects
);

router.delete(
    "/:id/subjects/:subjectId",
    authenticate,
    authorize("ADMIN"),
    removeSubjectFromClass
);

router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getClassById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createClass
);

router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateClass
);

export default router;
