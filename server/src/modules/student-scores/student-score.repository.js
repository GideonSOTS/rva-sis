/**
 * Student Score Repository Module
 *
 * Handles Prisma/database communication for Student Scores.
 *
 * Teacher-specific list queries restrict score records through
 * the Assessment Class and TeacherClassAssignment relationship.
 *
 * Academic correctness and permission decisions remain in the
 * service layer.
 */

import prisma from "../../lib/prisma.js";


const studentScoreInclude = {
    assessment: {
        include: {
            class:
                true,

            subject:
                true,

            term: {
                include: {
                    academicYear:
                        true,
                },
            },
        },
    },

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


// Finds one Student Score by ID.
export async function findStudentScoreById(
    id
) {
    return prisma.studentScore.findUnique({
        where: {
            id,
        },

        include:
            studentScoreInclude,
    });
}


// Finds a duplicate score using Assessment + Enrollment.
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

        include:
            studentScoreInclude,
    });
}


// Creates one Student Score.
export async function createStudentScore(
    data
) {
    return prisma.studentScore.create({
        data,

        include:
            studentScoreInclude,
    });
}


// Creates multiple Student Scores.
export async function createManyStudentScores(
    records
) {
    return prisma.studentScore.createMany({
        data:
            records,
    });
}


// Finds existing scores for an Assessment and Enrollment list.
export async function findStudentScoresByAssessmentAndEnrollmentIds(
    assessmentId,
    enrollmentIds
) {
    return prisma.studentScore.findMany({
        where: {
            assessmentId,

            enrollmentId: {
                in:
                    enrollmentIds,
            },
        },

        include:
            studentScoreInclude,

        orderBy: {
            enrollmentId:
                "asc",
        },
    });
}


// Returns unrestricted Student Scores for Administrator access.
export async function findStudentScores({
    assessmentId,
    enrollmentId,
    studentId,
    classId,
    subjectId,
    termId,
}) {
    const where = {};


    if (
        assessmentId !==
        undefined
    ) {
        where.assessmentId =
            assessmentId;
    }


    if (
        enrollmentId !==
        undefined
    ) {
        where.enrollmentId =
            enrollmentId;
    }


    const assessmentFilter = {};


    if (
        classId !==
        undefined
    ) {
        assessmentFilter.classId =
            classId;
    }


    if (
        subjectId !==
        undefined
    ) {
        assessmentFilter.subjectId =
            subjectId;
    }


    if (
        termId !==
        undefined
    ) {
        assessmentFilter.termId =
            termId;
    }


    if (
        Object.keys(
            assessmentFilter
        ).length >
        0
    ) {
        where.assessment =
            assessmentFilter;
    }


    if (
        studentId !==
        undefined
    ) {
        where.enrollment = {
            studentId,
        };
    }


    return prisma.studentScore.findMany({
        where,

        include:
            studentScoreInclude,

        orderBy: [
            {
                assessmentId:
                    "asc",
            },
            {
                enrollmentId:
                    "asc",
            },
        ],
    });
}


// Returns Student Scores only for Classes assigned to a Teacher.
export async function findTeacherAccessibleStudentScores({
    teacherId,
    academicYearId,
    termId,
    assessmentId,
    enrollmentId,
    studentId,
    classId,
    subjectId,
}) {
    const where = {
        assessment: {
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
    };


    if (
        assessmentId !==
        undefined
    ) {
        where.assessmentId =
            assessmentId;
    }


    if (
        enrollmentId !==
        undefined
    ) {
        where.enrollmentId =
            enrollmentId;
    }


    if (
        classId !==
        undefined
    ) {
        where.assessment.classId =
            classId;
    }


    if (
        subjectId !==
        undefined
    ) {
        where.assessment.subjectId =
            subjectId;
    }


    if (
        studentId !==
        undefined
    ) {
        where.enrollment = {
            studentId,

            academicYearId,

            termId,
        };
    }


    return prisma.studentScore.findMany({
        where,

        include:
            studentScoreInclude,

        orderBy: [
            {
                assessmentId:
                    "asc",
            },
            {
                enrollmentId:
                    "asc",
            },
        ],
    });
}


// Updates an existing Student Score.
export async function updateStudentScore(
    id,
    data
) {
    return prisma.studentScore.update({
        where: {
            id,
        },

        data,

        include:
            studentScoreInclude,
    });
}
