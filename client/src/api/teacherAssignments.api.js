/**
 * Teacher Assignments API
 *
 * Connects the RVA SIS frontend to Teacher ↔ Class assignment endpoints.
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Returns administrator-visible Teacher ↔ Class assignments.
export async function getTeacherAssignments(
    filters = {}
) {
    return apiRequest(
        `/teacher-assignments${buildQueryString(
            filters
        )}`
    );
}


// Creates a Teacher ↔ Class assignment.
export async function createTeacherAssignment(
    data
) {
    return apiRequest(
        "/teacher-assignments",
        {
            method:
                "POST",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Removes one Teacher ↔ Class assignment.
export async function removeTeacherAssignment(
    id
) {
    return apiRequest(
        `/teacher-assignments/${id}`,
        {
            method:
                "DELETE",
        }
    );
}


// Returns only assignments belonging to the signed-in Teacher.
export async function getMyTeacherAssignments(
    filters = {}
) {
    return apiRequest(
        `/teacher-assignments/me${buildQueryString(
            filters
        )}`
    );
}
