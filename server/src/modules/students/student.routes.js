import express from "express";

import {
    addStudentParent,
    createStudent,
    deleteStudent,
    getStudentById,
    getStudentParents,
    getStudents,
    updateStudent
} from "./student.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.get(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getStudents
);

router.get(
    "/:id/parents",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getStudentParents
);

router.post(
    "/:id/parents",
    authenticate,
    authorize("ADMIN"),
    addStudentParent
);

router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getStudentById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createStudent
);

router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateStudent
)

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    deleteStudent
);
export default router;