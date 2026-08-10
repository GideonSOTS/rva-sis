import express from "express";
import { checkStudent } from "./student.controller.js";

const router = express.Router();

router.get("/", checkStudent);

export default router;
