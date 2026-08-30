/**
 * Academic Years API Module
 *
 * Provides frontend access to academic-year records.
 *
 * Results use the academic year as the highest level of
 * academic context selection.
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves academic years using optional filters.
export async function getAcademicYears(
    filters = {}
) {
    return apiRequest(
        `/academic-years${buildQueryString(
            filters
        )}`
    );
}
