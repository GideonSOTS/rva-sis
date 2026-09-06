/**
 * Enrollment Repository Module
 *
 * Handles Enrollment database operations.
 *
 * Teacher-specific queries restrict Enrollment records through
 * the TeacherClassAssignment relation on the Enrollment's Class.
 */

import prisma from "../../lib/prisma.js";


const enrollmentInclude = {
    student:
        true,

    class:
        true,

    academicYear:
        true,

    term:
        true,
};


// Finds an Enrollment by ID without role restrictions.
export async function findEnrollmentById(
    id
) {
    return prisma.enrollment.findUnique({
        where: {
            id,
        },

        include:
            enrollmentInclude,
    });
}


// Finds an Enrollment only when its Class is assigned to the Teacher.
export async function findTeacherAccessibleEnrollmentById({
    enrollmentId,
    teacherId,
    academicYearId,
    termId,
}) {
    return prisma.enrollment.findFirst({
        where: {
            id:
                enrollmentId,

            academicYearId,

            termId,

            class: {
                teacherClassAssignments: {
                    some: {
                        teacherId,
                        academicYearId,
                        termId,
                    },
                },
            },
        },

        include:
            enrollmentInclude,
    });
}


// Finds multiple Enrollments by their IDs.
export async function findEnrollmentsByIds(
    ids
) {
    return prisma.enrollment.findMany({
        where: {
            id: {
                in:
                    ids,
            },
        },
    });
}


// Finds a Student Enrollment for one school period.
export async function findEnrollmentByPeriod(
    studentId,
    academicYearId,
    termId
) {
    return prisma.enrollment.findUnique({
        where: {
            studentId_academicYearId_termId: {
                studentId,
                academicYearId,
                termId,
            },
        },
    });
}


// Creates an Enrollment.
export async function createEnrollment(
    data
) {
    return prisma.enrollment.create({
        data,

        include:
            enrollmentInclude,
    });
}


// Returns unrestricted Enrollment records for Administrator access.
export async function findEnrollments({
    studentId,
    classId,
    academicYearId,
    termId,
    status,
}) {
    const where = {};


    if (
        studentId !==
        undefined
    ) {
        where.studentId =
            studentId;
    }


    if (
        classId !==
        undefined
    ) {
        where.classId =
            classId;
    }


    if (
        academicYearId !==
        undefined
    ) {
        where.academicYearId =
            academicYearId;
    }


    if (
        termId !==
        undefined
    ) {
        where.termId =
            termId;
    }


    if (
        status !==
        undefined
    ) {
        where.status =
            status;
    }


    return prisma.enrollment.findMany({
        where,

        include:
            enrollmentInclude,

        orderBy: {
            createdAt:
                "desc",
        },
    });
}


// Returns only Enrollment records belonging to Classes assigned to a Teacher.
export async function findTeacherAccessibleEnrollments({
    teacherId,
    academicYearId,
    termId,
    studentId,
    classId,
    status,
}) {
    const where = {
        academicYearId,

        termId,

        class: {
            teacherClassAssignments: {
                some: {
                    teacherId,
                    academicYearId,
                    termId,
                },
            },
        },
    };


    if (
        studentId !==
        undefined
    ) {
        where.studentId =
            studentId;
    }


    if (
        classId !==
        undefined
    ) {
        where.classId =
            classId;
    }


    if (
        status !==
        undefined
    ) {
        where.status =
            status;
    }


    return prisma.enrollment.findMany({
        where,

        include:
            enrollmentInclude,

        orderBy: {
            createdAt:
                "desc",
        },
    });
}


// Updates Enrollment status.
export async function updateEnrollmentStatus(
    id,
    status
) {
    return prisma.enrollment.update({
        where: {
            id,
        },

        data: {
            status,
        },

        include:
            enrollmentInclude,
    });
}
