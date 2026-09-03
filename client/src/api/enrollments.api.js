/**
 * Enrollment API Module
 *
 * Handles frontend communication with student Enrollment endpoints.
 *
 * An Enrollment connects:
 * - Student
 * - Class
 * - Academic Year
 * - Term
 *
 * Student scores and attendance use Enrollment records because
 * the Enrollment represents a Student inside a specific academic period.
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves Enrollment records using optional academic and status filters.
export async function getEnrollments(
    filters = {}
) {
    return apiRequest(
        `/enrollments${buildQueryString(
            filters
        )}`
    );
}


// Creates one Student Enrollment.
export async function createEnrollment(
    data
) {
    return apiRequest(
        "/enrollments",
        {
            method: "POST",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Changes an ACTIVE Enrollment to COMPLETED or WITHDRAWN.
export async function updateEnrollmentStatus(
    id,
    status
) {
    return apiRequest(
        `/enrollments/${id}/status`,
        {
            method: "PATCH",

            body:
                JSON.stringify({
                    status,
                }),
        }
    );
}
