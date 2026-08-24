import express from "express";

import {
    createAttendance,
    createBulkAttendance,
    getAttendanceById,
    updateAttendance,
} from "./attendance.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.post(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    createAttendance
);

router.post(
    "/bulk",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    createBulkAttendance
);

router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getAttendanceById
);

router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    updateAttendance
);

export default router;
