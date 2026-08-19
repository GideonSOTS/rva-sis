import express from "express";

import {
    createAcademicYear,
    getAcademicYears,
    getAcademicYearById,
    updateAcademicYear,
    setCurrentAcademicYear
} from "./academic-year.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.get(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getAcademicYears
);

router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getAcademicYearById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createAcademicYear
);

router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateAcademicYear
);

router.patch(
    "/:id/current",
    authenticate,
    authorize("ADMIN"),
    setCurrentAcademicYear
);

export default router;
