/**
 * Student Score Module Entry Point
 *
 * This file exposes the Student Score router to the main Express application.
 *
 * Other parts of the application therefore do not need to know the internal
 * filename of the route module.
 */

export {
    default as studentScoreRoutes,
} from "./student-score.routes.js";
