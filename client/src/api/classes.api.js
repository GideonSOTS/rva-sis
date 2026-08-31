/**
 * Classes API Module
 *
 * Provides frontend access to school classes.
 *
 * The Results feature uses classes to load the correct
 * student enrollments and result records.
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves school classes using optional filters.
export async function getClasses(
    filters = {}
) {
    return apiRequest(
        `/classes${buildQueryString(
            filters
        )}`
    );
}

// Retrieves the subjects officially assigned to one school class.
export async function getClassSubjects(
    classId
) {
    return apiRequest(
        `/classes/${classId}/subjects`
    );
}
