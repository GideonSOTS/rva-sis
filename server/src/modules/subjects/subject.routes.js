import express from "express";

import {
    createSubject,
    getSubjects,
    getSubjectById,
    updateSubject,
} from "./subject.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.get(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getSubjects
);

router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getSubjectById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createSubject
);

router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateSubject
);

export default router;
