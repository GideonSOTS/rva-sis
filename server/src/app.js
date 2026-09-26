/**
 * Main Express Application Module
 *
 * Creates the Express application, installs global security middleware,
 * registers feature routes, and installs the shared error handler.
 */

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";
import {
    rateLimit,
} from "express-rate-limit";

import {
    errorHandler,
} from "./middleware/errorHandler.js";

import {
    healthRoutes,
} from "./modules/health/index.js";

import {
    authRoutes,
} from "./modules/auth/index.js";

import {
    studentRoutes,
} from "./modules/students/index.js";

import {
    parentRoutes,
} from "./modules/parents/index.js";

import {
    academicYearRoutes,
} from "./modules/academic-years/index.js";

import {
    termRoutes,
} from "./modules/terms/index.js";

import {
    classRoutes,
} from "./modules/classes/index.js";

import {
    subjectRoutes,
} from "./modules/subjects/index.js";

import {
    enrollmentRoutes,
} from "./modules/enrollments/index.js";

import {
    attendanceRoutes,
} from "./modules/attendance/index.js";

import {
    assessmentRoutes,
} from "./modules/assessments/index.js";

import {
    studentScoreRoutes,
} from "./modules/student-scores/index.js";

import {
    resultRoutes,
} from "./modules/results/index.js";

import {
    userRoutes,
} from "./modules/users/index.js";

import {
    teacherAssignmentRoutes,
} from "./modules/teacher-assignments/index.js";

import {
    schoolCalendarRoutes,
} from "./modules/school-calendar/index.js";


const app =
    express();


// Trust the first reverse proxy in production hosting.
// Required so Express can correctly identify HTTPS requests
// and client IP addresses behind the hosting provider.
if (
    process.env.NODE_ENV ===
    "production"
) {
    app.set(
        "trust proxy",
        1
    );
}


// Adds standard HTTP security headers.
app.use(
    helmet()
);


// Keeps CORS available during local development.
// Production will normally serve the frontend and /api
// through the same public origin.
if (
    process.env.NODE_ENV !==
    "production"
) {
    app.use(
        cors({
            origin:
                true,

            credentials:
                true,
        })
    );
}


// Limits excessive requests across the complete API.
const apiLimiter =
    rateLimit({
        windowMs:
            15 *
            60 *
            1000,

        limit:
            1000,

        standardHeaders:
            "draft-8",

        legacyHeaders:
            false,

        message: {
            message:
                "Too many requests. Please try again later.",
        },
    });


app.use(
    "/api",
    apiLimiter
);


// Prevents excessively large JSON request bodies.
app.use(
    express.json({
        limit:
            "100kb",
    })
);


app.use(
    cookieParser()
);


// Registers API modules.
app.use(
    "/api",
    healthRoutes
);

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/users",
    userRoutes
);

app.use(
    "/api/teacher-assignments",
    teacherAssignmentRoutes
);

app.use(
    "/api/school-calendar",
    schoolCalendarRoutes
);

app.use(
    "/api/students",
    studentRoutes
);

app.use(
    "/api/parents",
    parentRoutes
);

app.use(
    "/api/academic-years",
    academicYearRoutes
);

app.use(
    "/api/terms",
    termRoutes
);

app.use(
    "/api/classes",
    classRoutes
);

app.use(
    "/api/subjects",
    subjectRoutes
);

app.use(
    "/api/assessments",
    assessmentRoutes
);

app.use(
    "/api/student-scores",
    studentScoreRoutes
);

app.use(
    "/api/results",
    resultRoutes
);

app.use(
    "/api/enrollments",
    enrollmentRoutes
);

app.use(
    "/api/attendance",
    attendanceRoutes
);


// Handles unknown API endpoints.
app.use(
    "/api",
    (
        req,
        res
    ) => {
        return res
            .status(404)
            .json({
                message:
                    "API endpoint not found.",
            });
    }
);

const __filename =
    fileURLToPath(
        import.meta.url
    );

const __dirname =
    path.dirname(
        __filename
    );

const clientDistPath =
    path.resolve(
        __dirname,
        "../../client/dist"
    );


if (
    process.env.NODE_ENV ===
    "production"
) {
    app.use(
        express.static(
            clientDistPath
        )
    );

    app.get(
        "/{*splat}",
        (
            req,
            res
        ) => {
            res.sendFile(
                path.join(
                    clientDistPath,
                    "index.html"
                )
            );
        }
    );
}

// Installs the global application error handler last.
app.use(
    errorHandler
);


export default app;