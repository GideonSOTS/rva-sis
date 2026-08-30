/**
 * Assessment API Module
 *
 * This module provides frontend functions for communicating with
 * the backend Assessment API.
 *
 * Score entry uses assessments to determine:
 * - class
 * - subject
 * - term
 * - maximum obtainable score
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves assessments using optional filters such as class, term, or status.
export async function getAssessments(
    filters = {}
) {
    return apiRequest(
        `/assessments${buildQueryString(
            filters
        )}`
    );
}
