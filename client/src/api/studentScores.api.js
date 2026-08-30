/**
 * Student Score API Module
 *
 * This module connects the React frontend to the Student Score backend.
 *
 * Key concepts:
 * - New scores can be entered individually or in bulk.
 * - Existing scores are updated using PATCH.
 * - Scores can be filtered by assessment, student, class, subject, or term.
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves stored scores using optional filters.
export async function getStudentScores(
    filters = {}
) {
    return apiRequest(
        `/student-scores${buildQueryString(
            filters
        )}`
    );
}


// Creates one StudentScore record.
export async function createStudentScore(
    data
) {
    return apiRequest(
        "/student-scores",
        {
            method: "POST",
            body: JSON.stringify(
                data
            ),
        }
    );
}


// Creates score records for several students under one assessment.
export async function createBulkStudentScores(
    data
) {
    return apiRequest(
        "/student-scores/bulk",
        {
            method: "POST",
            body: JSON.stringify(
                data
            ),
        }
    );
}


// Updates an already existing score rather than creating a duplicate record.
export async function updateStudentScore(
    studentScoreId,
    data
) {
    return apiRequest(
        `/student-scores/${studentScoreId}`,
        {
            method: "PATCH",
            body: JSON.stringify(
                data
            ),
        }
    );
}
