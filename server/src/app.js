/**
 * Main Express Application Module
 *
 * This module creates the Express application, installs global middleware,
 * registers every API feature route, and finally installs the global
 * error-handling middleware.
 */

import express from "express"; // Import the Express framework
import cors from "cors"; // Import the CORS middleware to handle cross-origin requests
import cookieParser from "cookie-parser";
import { errorHandler } from "./middleware/errorHandler.js";

import {healthRoutes} from "./modules/health/index.js"; // Import the healthRoutes from the health module
import { authRoutes } from "./modules/auth/index.js";
import { studentRoutes } from "./modules/students/index.js";
import {parentRoutes} from "./modules/parents/index.js"; // Import the parentRoutes from the parents module
import {academicYearRoutes} from "./modules/academic-years/index.js";
import { termRoutes } from "./modules/terms/index.js"
import {classRoutes} from "./modules/classes/index.js";
import {subjectRoutes} from "./modules/subjects/index.js";
import { enrollmentRoutes } from "./modules/enrollments/index.js"
import {attendanceRoutes} from "./modules/attendance/index.js";
import {assessmentRoutes} from "./modules/assessments/index.js";
import {
    studentScoreRoutes,
} from "./modules/student-scores/index.js";

import {
    resultRoutes,
} from "./modules/results/index.js";

import {
    userRoutes,
} from "./modules/users/index.js";

 import { teacherAssignmentRoutes } from "./modules/teacher-assignments/index.js";

const app = express(); // Create an instance of the Express application

// Middleware
app.use(cors()); // Middleware to enable CORS (Cross-Origin Resource Sharing)
app.use(express.json()); // Middleware to parse incoming JSON requests
app.use(cookieParser());


// Health check route
app.use("/api", healthRoutes);
app.use("/api/auth", authRoutes);
app.use(
    "/api/users",
    userRoutes
);

app.use("/api/teacher-assignments", teacherAssignmentRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/parents", parentRoutes);
app.use("/api/academic-years", academicYearRoutes );
app.use("/api/terms", termRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/student-scores", studentScoreRoutes);
app.use(
    "/api/results",
    resultRoutes
);


app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/attendance", attendanceRoutes);

app.use(errorHandler);

export default app;