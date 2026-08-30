/**
 * Student Score Repository Module
 *
 * This module handles database communication for student scores.
 *
 * Its responsibility is only Prisma/database access.
 * It does not decide whether a score is academically valid.
 *
 * The service layer will handle rules such as:
 * - correct class
 * - correct term
 * - maximum score
 * - active enrollment
 * - duplicate score prevention
 */

import prisma from "../../lib/prisma.js";

const studentScoreInclude = {
    assessment: {
        include: {
            class: true,

            subject: true,

            term: {
                include: {
                    academicYear: true,
                },
            },
        },
    },

    enrollment: {
        include: {
            student: true,

            class: true,

            academicYear: true,

            term: true,
        },
    },
};


// Finds one score using its primary database ID.
export async function findStudentScoreById(
    id
) {
    return prisma.studentScore.findUnique({
        where: {
            id,
        },

        include: studentScoreInclude,
    });
}


// Checks whether one student enrollment already has a score for an assessment.
export async function findStudentScoreByAssessmentAndEnrollment(
    assessmentId,
    enrollmentId
) {
    return prisma.studentScore.findUnique({
        where: {
            assessmentId_enrollmentId: {
                assessmentId,
                enrollmentId,
            },
        },

        include: studentScoreInclude,
    });
}


// Creates one student score after the service layer has validated it.
export async function createStudentScore(
    data
) {
    return prisma.studentScore.create({
        data,

        include: studentScoreInclude,
    });
}


// Creates several validated student scores in one database operation.
export async function createManyStudentScores(
    records
) {
    return prisma.studentScore.createMany({
        data: records,
    });
}


// Finds existing scores for one assessment and several enrollments.
export async function findStudentScoresByAssessmentAndEnrollmentIds(
    assessmentId,
    enrollmentIds
) {
    return prisma.studentScore.findMany({
        where: {
            assessmentId,

            enrollmentId: {
                in: enrollmentIds,
            },
        },

        include: studentScoreInclude,

        orderBy: {
            enrollmentId: "asc",
        },
    });
}


// Returns scores using optional filters supplied through the API.
export async function findStudentScores({
    assessmentId,
    enrollmentId,
    studentId,
    classId,
    subjectId,
    termId,
}) {
    const where = {};

    if (assessmentId !== undefined) {
        where.assessmentId =
            assessmentId;
    }

    if (enrollmentId !== undefined) {
        where.enrollmentId =
            enrollmentId;
    }

    const assessmentFilter = {};

    if (classId !== undefined) {
        assessmentFilter.classId =
            classId;
    }

    if (subjectId !== undefined) {
        assessmentFilter.subjectId =
            subjectId;
    }

    if (termId !== undefined) {
        assessmentFilter.termId =
            termId;
    }

    if (
        Object.keys(
            assessmentFilter
        ).length > 0
    ) {
        where.assessment =
            assessmentFilter;
    }

    if (studentId !== undefined) {
        where.enrollment = {
            studentId,
        };
    }

    return prisma.studentScore.findMany({
        where,

        include: studentScoreInclude,

        orderBy: [
            {
                assessmentId: "asc",
            },
            {
                enrollmentId: "asc",
            },
        ],
    });
}


// Updates the score value of an existing StudentScore record.
export async function updateStudentScore(
    id,
    data
) {
    return prisma.studentScore.update({
        where: {
            id,
        },

        data,

        include: studentScoreInclude,
    });
}
