import express from "express";

import {
    getTerms,
    getTermById,
    createTerm,
    updateTerm,
    setCurrentTerm
} from "./term.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

const router = express.Router();

router.get(
    "/",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getTerms
);


router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "TEACHER"),
    getTermById
);

router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createTerm
);

router.patch(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateTerm
);

router.patch(
    "/:id/current",
    authenticate,
    authorize("ADMIN"),
    setCurrentTerm
);

export default router;
