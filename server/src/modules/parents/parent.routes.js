import express from "express";

import {
    createMyParentProfile,
    getMyParentProfile,
    updateMyParentProfile,
    getParents,
    getMyStudents, //parent view
    getParentStudents // admin view
} from "./parent.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

export const router = express.Router();

router.post(
    "/me/profile",
    authenticate,
    authorize("PARENT"),
    createMyParentProfile
);

router.get(
    "/me/profile",
    authenticate,
    authorize("PARENT"),
    getMyParentProfile
);

router.patch(
    "/me/profile",
    authenticate,
    authorize("PARENT"),
    updateMyParentProfile
);

router.get(             // parent view of their wards
    "/me/students",
    authenticate,
    authorize("PARENT"),
    getMyStudents
);

router.get(
    "/",
    authenticate,
    authorize("ADMIN"),
    getParents
);


router.get(             // admin view of parent's wards
    "/:id/students",
    authenticate,
    authorize("ADMIN"),
    getParentStudents
);

export default router;