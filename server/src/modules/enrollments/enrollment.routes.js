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
    authorize("ADMIN"),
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
