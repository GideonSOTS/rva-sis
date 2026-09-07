/**
 * Attendance Service
 *
 * Implements the school's daily attendance lifecycle.
 *
 * ADMIN:
 * - sees all active students
 * - records ARRIVED
 * - records LEFT
 *
 * TEACHER:
 * - sees only students in assigned Classes
 * - records IN CLASS only
 *
 * PARENT:
 * - reads today's status for linked children
 *
 * The design deliberately separates checkpoint source from checkpoint
 * meaning so biometric capture can later call the same business logic.
 */

import {
    AppError,
} from "../../utils/AppError.js";

import {
    ensureDailyAttendance,
    findAttendanceEnrollmentById,
    findAttendanceRoster,
    findCurrentAcademicYear,
    findCurrentTerm,
    findParentChildrenAttendance,
    findTeacherAttendanceAssignment,
    recordArrival,
    recordDeparture,
    recordInClass,
} from "./attendance.repository.js";


const SCHOOL_TIME_ZONE =
    "Africa/Lagos";


// Builds a stable YYYY-MM-DD database key for today's Nigerian school date.
function getSchoolDateKey(
    now = new Date()
) {
    const parts =
        new Intl.DateTimeFormat(
            "en-CA",
            {
                timeZone:
                    SCHOOL_TIME_ZONE,

                year:
                    "numeric",

                month:
                    "2-digit",

                day:
                    "2-digit",
            }
        ).formatToParts(
            now
        );

    const values = {};

    for (
        const part of parts
    ) {
        if (
            part.type !==
            "literal"
        ) {
            values[
                part.type
            ] =
                part.value;
        }
    }

    return new Date(
        Date.UTC(
            Number(
                values.year
            ),

            Number(
                values.month
            ) - 1,

            Number(
                values.day
            )
        )
    );
}


// Resolves the current Academic Year and current Term used by Attendance.
async function resolveCurrentAttendancePeriod() {
    const academicYear =
        await findCurrentAcademicYear();

    if (
        !academicYear
    ) {
        throw new AppError(
            "No current Academic Year is configured.",
            400
        );
    }

    const term =
        await findCurrentTerm(
            academicYear.id
        );

    if (
        !term
    ) {
        throw new AppError(
            "No current Term is configured for the current Academic Year.",
            400
        );
    }

    return {
        academicYear,
        term,
    };
}


// Creates the simple live status consumed by staff and Parent Portal.
function buildAttendanceStatus(
    attendance
) {
    if (
        !attendance
    ) {
        return {
            code:
                "NOT_RECORDED",

            timestamp:
                null,
        };
    }

    if (
        attendance.leftAt
    ) {
        return {
            code:
                "LEFT",

            timestamp:
                attendance.leftAt,
        };
    }

    if (
        attendance.inClassAt
    ) {
        return {
            code:
                "IN_CLASS",

            timestamp:
                attendance.inClassAt,
        };
    }

    if (
        attendance.arrivedAt
    ) {
        return {
            code:
                "ARRIVED",

            timestamp:
                attendance.arrivedAt,
        };
    }

    return {
        code:
            "NOT_RECORDED",

        timestamp:
            null,
    };
}


// Ensures the Enrollment belongs to today's current academic period.
function ensureEnrollmentInCurrentPeriod(
    enrollment,
    academicYearId,
    termId
) {
    if (
        !enrollment
    ) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }

    if (
        enrollment.status !==
        "ACTIVE"
    ) {
        throw new AppError(
            "Attendance cannot be recorded for an inactive Enrollment.",
            400
        );
    }

    if (
        enrollment.academicYearId !==
            academicYearId ||
        enrollment.termId !==
            termId
    ) {
        throw new AppError(
            "Attendance can only be recorded for the current Academic Year and Term.",
            400
        );
    }
}


// Ensures a Teacher may work with the supplied Enrollment.
async function ensureTeacherEnrollmentAccess({
    teacherId,
    enrollment,
}) {
    const assignment =
        await findTeacherAttendanceAssignment({
            teacherId,

            classId:
                enrollment.classId,

            academicYearId:
                enrollment.academicYearId,

            termId:
                enrollment.termId,
        });

    if (
        !assignment
    ) {
        throw new AppError(
            "You are not assigned to this student's Class.",
            403
        );
    }
}


// Converts a raw Enrollment roster row into the API's attendance-row shape.
function buildRosterItem(
    enrollment
) {
    const attendance =
        enrollment.attendance?.[
            0
        ] ??
        null;

    return {
        enrollmentId:
            enrollment.id,

        student:
            enrollment.student,

        class:
            enrollment.class,

        attendance,

        currentStatus:
            buildAttendanceStatus(
                attendance
            ),
    };
}


// Returns today's Attendance roster based on the authenticated user's role.
export async function getTodayAttendanceService({
    user,
    classId,
}) {
    const {
        academicYear,
        term,
    } =
        await resolveCurrentAttendancePeriod();

    const date =
        getSchoolDateKey();

    const teacherId =
        user.role ===
        "TEACHER"
            ? user.id
            : undefined;

    const enrollments =
        await findAttendanceRoster({
            academicYearId:
                academicYear.id,

            termId:
                term.id,

            date,

            teacherId,

            classId,
        });

    const classesMap =
        new Map();

    for (
        const enrollment of enrollments
    ) {
        classesMap.set(
            enrollment.class.id,
            enrollment.class
        );
    }

    return {
        date,

        classes:
            Array.from(
                classesMap.values()
            ),

        records:
            enrollments.map(
                buildRosterItem
            ),
    };
}


// Records a student's school arrival for an Administrator.
export async function recordArrivalService({
    user,
    enrollmentId,
}) {
    const {
        academicYear,
        term,
    } =
        await resolveCurrentAttendancePeriod();

    const enrollment =
        await findAttendanceEnrollmentById(
            enrollmentId
        );

    ensureEnrollmentInCurrentPeriod(
        enrollment,
        academicYear.id,
        term.id
    );

    const date =
        getSchoolDateKey();

    const attendance =
        await ensureDailyAttendance({
            enrollmentId,
            date,
        });

    if (
        attendance.arrivedAt
    ) {
        throw new AppError(
            "Arrival has already been recorded for this student today.",
            409
        );
    }

    if (
        attendance.leftAt
    ) {
        throw new AppError(
            "Arrival cannot be recorded after the student has left school.",
            409
        );
    }

    return recordArrival({
        attendanceId:
            attendance.id,

        timestamp:
            new Date(),

        userId:
            user.id,
    });
}


// Records classroom presence for an assigned Teacher.
export async function recordInClassService({
    user,
    enrollmentId,
}) {
    const {
        academicYear,
        term,
    } =
        await resolveCurrentAttendancePeriod();

    const enrollment =
        await findAttendanceEnrollmentById(
            enrollmentId
        );

    ensureEnrollmentInCurrentPeriod(
        enrollment,
        academicYear.id,
        term.id
    );

    await ensureTeacherEnrollmentAccess({
        teacherId:
            user.id,

        enrollment,
    });

    const date =
        getSchoolDateKey();

    const attendance =
        await ensureDailyAttendance({
            enrollmentId,
            date,
        });

    if (
        attendance.leftAt
    ) {
        throw new AppError(
            "This student has already been recorded as having left school.",
            409
        );
    }

    if (
        attendance.inClassAt
    ) {
        throw new AppError(
            "This student is already marked In Class.",
            409
        );
    }

    /*
     * Arrival is deliberately not mandatory here.
     *
     * If an Administrator misses the gate-arrival checkpoint,
     * the Teacher must still be able to confirm that the student
     * is physically present in the classroom.
     */
    return recordInClass({
        attendanceId:
            attendance.id,

        timestamp:
            new Date(),

        userId:
            user.id,
    });
}


// Records a student's school departure for an Administrator.
export async function recordDepartureService({
    user,
    enrollmentId,
}) {
    const {
        academicYear,
        term,
    } =
        await resolveCurrentAttendancePeriod();

    const enrollment =
        await findAttendanceEnrollmentById(
            enrollmentId
        );

    ensureEnrollmentInCurrentPeriod(
        enrollment,
        academicYear.id,
        term.id
    );

    const date =
        getSchoolDateKey();

    const attendance =
        await ensureDailyAttendance({
            enrollmentId,
            date,
        });

    if (
        attendance.leftAt
    ) {
        throw new AppError(
            "Departure has already been recorded for this student today.",
            409
        );
    }

    if (
        !attendance.arrivedAt &&
        !attendance.inClassAt
    ) {
        throw new AppError(
            "Record the student's arrival or classroom presence before recording departure.",
            400
        );
    }

    return recordDeparture({
        attendanceId:
            attendance.id,

        timestamp:
            new Date(),

        userId:
            user.id,
    });
}


// Returns today's live Attendance status for the signed-in Parent's children.
export async function getMyChildrenAttendanceService(
    parentId
) {
    const {
        academicYear,
        term,
    } =
        await resolveCurrentAttendancePeriod();

    const date =
        getSchoolDateKey();

    const relationships =
        await findParentChildrenAttendance({
            parentId,

            academicYearId:
                academicYear.id,

            termId:
                term.id,

            date,
        });

    return relationships.map(
        (relationship) => {
            const enrollment =
                relationship.student
                    ?.enrollments?.[
                    0
                ] ??
                null;

            const attendance =
                enrollment
                    ?.attendance?.[
                    0
                ] ??
                null;

            return {
                relationshipId:
                    relationship.id,

                studentId:
                    relationship.studentId,

                student:
                    {
                        id:
                            relationship
                                .student
                                .id,

                        admissionNo:
                            relationship
                                .student
                                .admissionNo,

                        firstName:
                            relationship
                                .student
                                .firstName,

                        middleName:
                            relationship
                                .student
                                .middleName,

                        lastName:
                            relationship
                                .student
                                .lastName,
                    },

                class:
                    enrollment
                        ?.class ??
                    null,

                attendance,

                currentStatus:
                    buildAttendanceStatus(
                        attendance
                    ),
            };
        }
    );
}
