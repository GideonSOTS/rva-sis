/**
 * Terms API Module
 *
 * Provides frontend access to school terms.
 *
 * Results use terms to determine which assessments and
 * enrollments belong to the reporting period.
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves terms using optional academic-year and status filters.
export async function getTerms(
    filters = {}
) {
    return apiRequest(
        `/terms${buildQueryString(
            filters
        )}`
    );
}