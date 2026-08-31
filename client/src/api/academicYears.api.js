/**
 * Academic Years API Module
 *
 * Connects the React frontend to Academic Year backend operations.
 *
 * The frontend can:
 * - list academic years
 * - create a new year
 * - edit an existing year
 * - make a year current
 * - archive or restore a year
 */

import {
    apiRequest,
} from "./client.js";

import {
    buildQueryString,
} from "./query.js";


// Retrieves Academic Years using optional filters.
export async function getAcademicYears(
    filters = {}
) {
    return apiRequest(
        `/academic-years${buildQueryString(
            filters
        )}`
    );
}


// Creates a new academic year.
export async function createAcademicYear(
    data
) {
    return apiRequest(
        "/academic-years",
        {
            method: "POST",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Updates the editable information of an academic year.
export async function updateAcademicYear(
    id,
    data
) {
    return apiRequest(
        `/academic-years/${id}`,
        {
            method: "PATCH",

            body:
                JSON.stringify(
                    data
                ),
        }
    );
}


// Makes one Academic Year the current school session.
export async function makeAcademicYearCurrent(
    id
) {
    return apiRequest(
        `/academic-years/${id}/current`,
        {
            method: "PATCH",
        }
    );
}


// Archives or restores one Academic Year.
export async function changeAcademicYearStatus(
    id,
    status
) {
    return apiRequest(
        `/academic-years/${id}/status`,
        {
            method: "PATCH",

            body:
                JSON.stringify({
                    status,
                }),
        }
    );
}
