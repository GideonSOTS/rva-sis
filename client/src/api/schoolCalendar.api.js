/**
 * School Calendar API
 *
 * Provides Admin access to date-specific School Calendar overrides.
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


// Deletes an override and restores the normal weekly rule.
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
