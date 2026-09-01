/**
 * Subjects API Module
 *
 * Handles communication between the frontend and Subject endpoints.
 *
 * Supports:
 * - fetching subjects
 * - creating subjects
 * - updating subjects
 * - archiving/restoring subjects
 */


import {
    apiRequest,
} from "./client.js";


import {
    buildQueryString,
} from "./query.js";


// Retrieves subjects with optional filters.
export async function getSubjects(
    filters = {}
) {
    return apiRequest(
        `/subjects${buildQueryString(filters)}`
    );
}


// Creates a new subject.
export async function createSubject(
    data
) {
    return apiRequest(
        "/subjects",
        {
            method: "POST",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Updates subject information.
export async function updateSubject(
    id,
    data
) {
    return apiRequest(
        `/subjects/${id}`,
        {
            method: "PATCH",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Changes subject status.
export async function changeSubjectStatus(
    id,
    status
) {
    return apiRequest(
        `/subjects/${id}/status`,
        {
            method: "PATCH",

            body:
                JSON.stringify({
                    status,
                }),
        }
    );
}
