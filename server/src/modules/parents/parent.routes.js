import express from "express";

import {
    getMyStudents, //parent view
    getParentStudents // admin view
} from "./parent.controller.js";

import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";

export const router = express.Router();

router.get(             // parent view of their wards
    "/me/students",
    authenticate,
    authorize("PARENT"),
    getMyStudents
);

router.get(             // admin view of parent's wards
    "/:id/students",
    authenticate,
    authorize("ADMIN"),
    getParentStudents
);

export default router;