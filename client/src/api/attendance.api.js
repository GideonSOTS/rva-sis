/**
 * Attendance API
 *
 * Provides the frontend with the daily Attendance workflow.
 *
 * ADMIN:
 * - loads today's roster
 * - records arrival
 * - records departure
 *
 * TEACHER:
 * - loads assigned Students
 * - records classroom presence
 *
 * PARENT:
 * - reads today's Attendance state for linked children
 */

import {
    apiRequest,
} from "./client.js";


// Returns today's role-restricted Attendance roster.
export async function getTodayAttendance({
    classId,
} = {}) {
    const query =
        classId
            ? `?classId=${classId}`
            : "";

    return apiRequest(
        `/attendance/today${query}`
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


// Records a Student as being In Class.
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


// Records a Student as having left school.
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


// Returns today's Attendance state for the Parent's linked children.
export async function getMyChildrenAttendanceToday() {
    return apiRequest(
        "/attendance/my-children/today"
    );
}
