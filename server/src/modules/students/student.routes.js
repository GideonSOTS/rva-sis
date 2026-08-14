import express from "express";

import {
    createStudent,
    getStudentById,
    getStudents,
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



export default router;