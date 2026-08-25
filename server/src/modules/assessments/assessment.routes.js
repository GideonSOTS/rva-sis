import express from "express";

import {
    createAssessment,
    deleteAssessment,
    getAssessmentById,
    getAssessments,
    updateAssessment,
} from "./assessment.controller.js";

import {
    authenticate,
} from "../../middleware/authenticate.js";

import {
    authorize,
} from "../../middleware/authorize.js";

const router = express.Router();

router.get(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getAssessments
);

router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getAssessmentById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createAssessment
);

router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateAssessment
);

router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    deleteAssessment
);

export default router;
