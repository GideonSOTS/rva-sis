/**
 * Attendance API
 *
 * Provides frontend access to today's Attendance workflow.
 *
 * Staff users receive role-restricted rosters from the backend.
 * Parents receive today's status for their linked children.
 */

import {
    apiRequest,
} from "./client.js";


// Returns today's Attendance roster for the signed-in Admin or Teacher.
export async function getTodayAttendance({
    classId,
} = {}) {
    const params =
        new URLSearchParams();

    if (
        classId
    ) {
        params.set(
            "classId",
            classId
        );
    }

    const query =
        params.toString();

    return apiRequest(
        `/attendance/today${
            query
                ? `?${query}`
                : ""
        }`
    );
}


// Records a Student's school arrival.
export async function markStudentArrived(
    enrollmentId
) {
    return apiRequest(
        `/attendance/${enrollmentId}/arrive`,
        {
            method:
                "POST",
        }
    );
}


// Records a Student's classroom presence.
export async function markStudentInClass(
    enrollmentId
) {
    return apiRequest(
        `/attendance/${enrollmentId}/in-class`,
        {
            method:
                "POST",
        }
    );
}


// Records a Student's school departure.
export async function markStudentLeft(
    enrollmentId
) {
    return apiRequest(
        `/attendance/${enrollmentId}/leave`,
        {
            method:
                "POST",
        }
    );
}


// Returns today's Attendance status for the signed-in Parent's children.
export async function getMyChildrenAttendanceToday() {
    return apiRequest(
        "/attendance/my-children/today"
    );
}
