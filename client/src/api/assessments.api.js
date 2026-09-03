/**
 * Assessment API Module
 *
 * Handles frontend communication with the Assessment API.
 *
 * Supports:
 * - fetching assessments
 * - creating assessments
 * - editing assessments
 * - archiving assessments
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves assessments using optional academic filters.
export async function getAssessments(
    filters = {}
) {
    return apiRequest(
        `/assessments${buildQueryString(
            filters
        )}`
    );
}


// Creates a new assessment.
export async function createAssessment(
    data
) {
    return apiRequest(
        "/assessments",
        {
            method: "POST",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Updates editable assessment information.
export async function updateAssessment(
    id,
    data
) {
    return apiRequest(
        `/assessments/${id}`,
        {
            method: "PATCH",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Archives an assessment without deleting its historical records.
export async function archiveAssessment(
    id
) {
    return apiRequest(
        `/assessments/${id}`,
        {
            method: "DELETE",
        }
    );
}
