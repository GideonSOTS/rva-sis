/**
 * School Calendar API
 *
 * Provides Administrator access to date-specific School Calendar
 * exceptions such as holidays, closures and special school days.
 */

import {
    apiRequest,
} from "./client.js";


// Returns every configured School Calendar override.
export async function getSchoolCalendarDays() {
    return apiRequest(
        "/school-calendar"
    );
}


// Creates one School Calendar override.
export async function createSchoolCalendarDay(
    data
) {
    return apiRequest(
        "/school-calendar",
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


// Updates one School Calendar override.
export async function updateSchoolCalendarDay(
    id,
    data
) {
    return apiRequest(
        `/school-calendar/${id}`,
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


// Deletes one School Calendar override.
export async function deleteSchoolCalendarDay(
    id
) {
    return apiRequest(
        `/school-calendar/${id}`,
        {
            method:
                "DELETE",
        }
    );
}
