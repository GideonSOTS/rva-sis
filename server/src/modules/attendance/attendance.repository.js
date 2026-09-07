/**
 * Attendance Repository
 *
 * Contains all Prisma operations required by the daily attendance lifecycle.
 *
 * Attendance uses one database row per active Enrollment per school day.
 *
 * Daily checkpoints:
 * - ARRIVED: recorded by an administrator
 * - IN CLASS: recorded by the assigned teacher
 * - LEFT: recorded by an administrator
 *
 * Academic Year and Term are resolved internally so Teachers do not need
 * to select or manage academic-period context.
 */

import prisma from
    "../../lib/prisma.js";


const attendanceInclude = {
    enrollment: {
        include: {
            student:
                true,

            class:
                true,

            academicYear:
                true,

            term:
                true,
        },
    },
};


// Finds the Academic Year currently active for school operations.
export async function findCurrentAcademicYear() {
    return prisma.academicYear.findFirst({
        where: {
            isCurrent:
                true,

            status:
                "ACTIVE",
        },
    });
}


// Finds the current Term inside the supplied Academic Year.
export async function findCurrentTerm(
    academicYearId
) {
    return prisma.term.findFirst({
        where: {
            academicYearId,

            isCurrent:
                true,

            status:
                "ACTIVE",
        },
    });
}


// Finds one active Enrollment and its academic context.
export async function findAttendanceEnrollmentById(
    enrollmentId
) {
    return prisma.enrollment.findUnique({
        where: {
            id:
                enrollmentId,
        },

        include: {
            student:
                true,

            class:
                true,

            academicYear:
                true,

            term:
                true,
        },
    });
}


// Verifies that a Teacher is assigned to the Enrollment's Class and period.
export async function findTeacherAttendanceAssignment({
    teacherId,
    classId,
    academicYearId,
    termId,
}) {
    return prisma.teacherClassAssignment.findFirst({
        where: {
            teacherId,
            classId,
            academicYearId,
            termId,
        },
    });
}


// Returns all active Enrollments accessible to Admin or Teacher for today.
export async function findAttendanceRoster({
    academicYearId,
    termId,
    date,
    teacherId,
    classId,
}) {
    const where = {
        academicYearId,
        termId,
        status:
            "ACTIVE",
    };

    if (
        classId !==
        undefined
    ) {
        where.classId =
            classId;
    }

    if (
        teacherId !==
        undefined
    ) {
        where.class = {
            teacherClassAssignments: {
                some: {
                    teacherId,
                    academicYearId,
                    termId,
                },
            },
        };
    }

    return prisma.enrollment.findMany({
        where,

        include: {
            student:
                true,

            class:
                true,

            attendance: {
                where: {
                    date,
                },

                take:
                    1,
            },
        },

        orderBy: [
            {
                class: {
                    name:
                        "asc",
                },
            },

            {
                student: {
                    firstName:
                        "asc",
                },
            },

            {
                student: {
                    lastName:
                        "asc",
                },
            },
        ],
    });
}


// Finds one daily Attendance row.
export async function findAttendanceByEnrollmentAndDate(
    enrollmentId,
    date
) {
    return prisma.attendance.findUnique({
        where: {
            enrollmentId_date: {
                enrollmentId,
                date,
            },
        },

        include:
            attendanceInclude,
    });
}


// Creates an empty checkpoint record if today's Attendance row does not exist.
export async function ensureDailyAttendance({
    enrollmentId,
    date,
}) {
    return prisma.attendance.upsert({
        where: {
            enrollmentId_date: {
                enrollmentId,
                date,
            },
        },

        update: {},

        create: {
            enrollmentId,
            date,
        },

        include:
            attendanceInclude,
    });
}


// Records the student's school-arrival checkpoint.
export async function recordArrival({
    attendanceId,
    timestamp,
    userId,
}) {
    return prisma.attendance.update({
        where: {
            id:
                attendanceId,
        },

        data: {
            arrivedAt:
                timestamp,

            arrivedByUserId:
                userId,

            arrivalSource:
                "MANUAL",
        },

        include:
            attendanceInclude,
    });
}


// Records classroom confirmation for the student.
export async function recordInClass({
    attendanceId,
    timestamp,
    userId,
}) {
    return prisma.attendance.update({
        where: {
            id:
                attendanceId,
        },

        data: {
            inClassAt:
                timestamp,

            inClassByUserId:
                userId,

            classSource:
                "MANUAL",
        },

        include:
            attendanceInclude,
    });
}


// Records the student's departure checkpoint.
export async function recordDeparture({
    attendanceId,
    timestamp,
    userId,
}) {
    return prisma.attendance.update({
        where: {
            id:
                attendanceId,
        },

        data: {
            leftAt:
                timestamp,

            leftByUserId:
                userId,

            departureSource:
                "MANUAL",
        },

        include:
            attendanceInclude,
    });
}


// Returns a Parent's linked children with today's active Enrollment and Attendance.
export async function findParentChildrenAttendance({
    parentId,
    academicYearId,
    termId,
    date,
}) {
    return prisma.studentParent.findMany({
        where: {
            parentId,
        },

        include: {
            student: {
                include: {
                    enrollments: {
                        where: {
                            academicYearId,
                            termId,
                            status:
                                "ACTIVE",
                        },

                        include: {
                            class:
                                true,

                            attendance: {
                                where: {
                                    date,
                                },

                                take:
                                    1,
                            },
                        },

                        take:
                            1,
                    },
                },
            },
        },

        orderBy: {
            student: {
                firstName:
                    "asc",
            },
        },
    });
}
