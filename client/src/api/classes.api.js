/**
 * Classes API Module
 *
 * Handles communication between the frontend and Class API.
 *
 * Supports:
 * - retrieving classes
 * - creating classes
 * - editing classes
 * - changing class status
 */


import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";



// Retrieves classes with optional status filter.
export async function getClasses(
    filters = {}
) {

    return apiRequest(
        `/classes${buildQueryString(filters)}`
    );

}

export async function getClassSubjects(
    classId
) {
    return apiRequest(
        `/classes/${classId}/subjects`
    );
}


// Creates a new class.
export async function createClass(
    data
) {

    return apiRequest(
        "/classes",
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



// Updates class information.
export async function updateClass(
    id,
    data
) {

    return apiRequest(
        `/classes/${id}`,
        {
            method:
                "PATCH",

            body:
                JSON.stringify(
                    data
                ),
        }
    );

}



// Archives or restores a class.
export async function changeClassStatus(
    id,
    status
) {

    return apiRequest(
        `/classes/${id}/status`,
        {
            method:
                "PATCH",

            body:
                JSON.stringify({
                    status,
                }),
        }
    );

}
