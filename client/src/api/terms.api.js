/**
 * Terms API Module
 *
 * Connects the React frontend to Term-management endpoints.
 *
 * Supports:
 * - retrieving Terms
 * - creating Terms
 * - editing Terms
 * - setting the current Term
 * - archiving and restoring Terms
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves Terms using optional Academic Year, status and current filters.
export async function getTerms(
    filters = {}
) {
    return apiRequest(
        `/terms${buildQueryString(
            filters
        )}`
    );
}


// Creates a new Term inside an Academic Year.
export async function createTerm(
    data
) {
    return apiRequest(
        "/terms",
        {
            method: "POST",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Updates the editable information of an existing Term.
export async function updateTerm(
    id,
    data
) {
    return apiRequest(
        `/terms/${id}`,
        {
            method: "PATCH",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Makes one Term the school's current Term.
export async function makeTermCurrent(
    id
) {
    return apiRequest(
        `/terms/${id}/current`,
        {
            method: "PATCH",
        }
    );
}


// Archives or restores a Term.
export async function changeTermStatus(
    id,
    status
) {
    return apiRequest(
        `/terms/${id}/status`,
        {
            method: "PATCH",

            body:
                JSON.stringify({
                    status,
                }),
        }
    );
}
