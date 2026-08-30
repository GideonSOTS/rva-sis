/**
 * Results API Module
 *
 * Connects the frontend Results feature to the backend Results API.
 *
 * It supports:
 * - preparing cumulative quarter results
 * - retrieving result lists
 * - retrieving one detailed result
 * - publishing completed results
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves generated results using optional academic filters.
export async function getResults(
    filters = {}
) {
    return apiRequest(
        `/results${buildQueryString(
            filters
        )}`
    );
}


// Generates or refreshes one student's cumulative quarter result.
export async function generateResult(
    data
) {
    return apiRequest(
        "/results/generate",
        {
            method: "POST",

            body: JSON.stringify(
                data
            ),
        }
    );
}


// Retrieves one detailed result snapshot.
export async function getResultById(
    id
) {
    return apiRequest(
        `/results/${id}`
    );
}


// Publishes one completed result as an official academic record.
export async function publishResult(
    id
) {
    return apiRequest(
        `/results/${id}/publish`,
        {
            method: "POST",
        }
    );
}
