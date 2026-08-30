/**
 * Enrollment API Module
 *
 * This module communicates with the Enrollment backend.
 *
 * Score entry uses enrollment records rather than raw Student IDs because
 * an enrollment represents a student inside a particular class and term.
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves enrollment records using optional academic filters.
export async function getEnrollments(
    filters = {}
) {
    return apiRequest(
        `/enrollments${buildQueryString(
            filters
        )}`
    );
}
