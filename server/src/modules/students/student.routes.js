import express from "express";

import {
    createStudent,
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

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createStudent
);

export default router;