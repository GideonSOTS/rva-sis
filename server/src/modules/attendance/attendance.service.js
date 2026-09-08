/**
 * Attendance Service
 *
 * Implements the daily Attendance lifecycle with School Calendar awareness.
 *
 * ADMIN:
 * - sees all active students
 * - records ARRIVED
 * - records LEFT
 *
 * TEACHER:
 * - sees assigned students only
 * - records IN CLASS
 *
 * PARENT:
 * - reads today's Attendance state
 *
 * All Attendance recording is blocked when the School Calendar indicates
 * that school is closed.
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

import {
    getTodaySchoolDateKey,
    resolveSchoolDayService,
} from "../school-calendar/school-calendar.service.js";


// Resolves the current Academic Year and Term.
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


// Verifies that today is an active school day before any Attendance write.
async function resolveOpenSchoolDay() {
    const date =
        getTodaySchoolDateKey();

    const schoolDay =
        await resolveSchoolDayService(
            date
        );

    if (
        !schoolDay.isSchoolDay
    ) {
        throw new AppError(
            `Attendance cannot be recorded today because school is closed: ${schoolDay.title || "School Closed"}.`,
            400
        );
    }

    return {
        date,
        schoolDay,
    };
}


// Builds the live Student Attendance status.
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


// Ensures an Enrollment belongs to the current Attendance period.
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


// Verifies that the Teacher is assigned to the Student's Class.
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


// Converts one Enrollment into an Attendance roster row.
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


// Returns today's role-restricted Attendance roster.
export async function getTodayAttendanceService({
    user,
    classId,
}) {
    const date =
        getTodaySchoolDateKey();

    const schoolDay =
        await resolveSchoolDayService(
            date
        );

    if (
        !schoolDay.isSchoolDay
    ) {
        return {
            date,
            schoolDay,
            classes: [],
            records: [],
        };
    }

    const {
        academicYear,
        term,
    } =
        await resolveCurrentAttendancePeriod();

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

        schoolDay,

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


// Records ARRIVED for an Administrator.
export async function recordArrivalService({
    user,
    enrollmentId,
}) {
    const {
        date,
    } =
        await resolveOpenSchoolDay();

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


// Records IN CLASS for an assigned Teacher.
export async function recordInClassService({
    user,
    enrollmentId,
}) {
    const {
        date,
    } =
        await resolveOpenSchoolDay();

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

    return recordInClass({
        attendanceId:
            attendance.id,

        timestamp:
            new Date(),

        userId:
            user.id,
    });
}


// Records LEFT for an Administrator.
export async function recordDepartureService({
    user,
    enrollmentId,
}) {
    const {
        date,
    } =
        await resolveOpenSchoolDay();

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


// Returns School Calendar state and today's Attendance for a Parent's children.
export async function getMyChildrenAttendanceService(
    parentId
) {
    const date =
        getTodaySchoolDateKey();

    const schoolDay =
        await resolveSchoolDayService(
            date
        );

    if (
        !schoolDay.isSchoolDay
    ) {
        return {
            date,
            schoolDay,
            attendance: [],
        };
    }

    const {
        academicYear,
        term,
    } =
        await resolveCurrentAttendancePeriod();

    const relationships =
        await findParentChildrenAttendance({
            parentId,

            academicYearId:
                academicYear.id,

            termId:
                term.id,

            date,
        });

    const attendance =
        relationships.map(
            (
                relationship
            ) => {
                const enrollment =
                    relationship.student
                        ?.enrollments?.[
                        0
                    ] ??
                    null;

                const dailyAttendance =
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

                    student: {
                        id:
                            relationship.student.id,

                        admissionNo:
                            relationship.student.admissionNo,

                        firstName:
                            relationship.student.firstName,

                        middleName:
                            relationship.student.middleName,

                        lastName:
                            relationship.student.lastName,
                    },

                    class:
                        enrollment?.class ??
                        null,

                    attendance:
                        dailyAttendance,

                    currentStatus:
                        buildAttendanceStatus(
                            dailyAttendance
                        ),
                };
            }
        );

    return {
        date,
        schoolDay,
        attendance,
    };
}
