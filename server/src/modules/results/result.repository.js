/**
 * Result Repository Module
 *
 * This module contains all Prisma/database operations needed by
 * the Results feature.
 *
 * It deliberately contains no grading or cumulative-result logic.
 * Those rules belong in result.service.js and grading.service.js.
 */

import prisma from
    "../../lib/prisma.js";


// Finds the full enrollment context required to calculate a student's result.
export async function findResultEnrollmentById(
    id
) {
    return prisma.enrollment
        .findUnique({
            where: {
                id,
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


// Finds all active assessments expected for the student's class and cumulative quarter range.
export async function findExpectedAssessments({
    classId,
    termId,
    quarters,
}) {
    return prisma.assessment
        .findMany({
            where: {
                classId,

                termId,

                quarter: {
                    in:
                        quarters,
                },

                status:
                    "ACTIVE",
            },

            include: {
                subject:
                    true,
            },

            orderBy: [
                {
                    subjectId:
                        "asc",
                },

                {
                    createdAt:
                        "asc",
                },
            ],
        });
}


// Finds the student's score records for the assessments participating in the result.
export async function findScoresForResult({
    enrollmentId,
    assessmentIds,
}) {
    return prisma.studentScore
        .findMany({
            where: {
                enrollmentId,

                assessmentId: {
                    in:
                        assessmentIds,
                },
            },

            include: {
                assessment: {
                    include: {
                        subject:
                            true,
                    },
                },
            },
        });
}


// Finds a generated result for one enrollment and quarter.
export async function findResultByEnrollmentAndQuarter(
    enrollmentId,
    quarter
) {
    return prisma.result
        .findUnique({
            where: {
                enrollmentId_quarter:
                    {
                        enrollmentId,
                        quarter,
                    },
            },

            include: {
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

                subjects: {
                    include: {
                        subject:
                            true,
                    },

                    orderBy: {
                        subject: {
                            name:
                                "asc",
                        },
                    },
                },
            },
        });
}


// Creates or refreshes a DRAFT result and replaces its subject calculations atomically.
export async function saveDraftResult({
    enrollmentId,
    quarter,
    isComplete,
    overallAverage,
    overallGrade,
    totalSubjects,
    passedSubjects,
    failedSubjects,
    subjectResults,
}) {
    return prisma.$transaction(
        async (tx) => {
            const result =
                await tx.result
                    .upsert({
                        where: {
                            enrollmentId_quarter:
                                {
                                    enrollmentId,
                                    quarter,
                                },
                        },

                        create: {
                            enrollmentId,
                            quarter,
                            status:
                                "DRAFT",

                            isComplete,
                            overallAverage,
                            overallGrade,
                            totalSubjects,
                            passedSubjects,
                            failedSubjects,
                        },

                        update: {
                            isComplete,
                            overallAverage,
                            overallGrade,
                            totalSubjects,
                            passedSubjects,
                            failedSubjects,
                        },
                    });

            await tx.resultSubject
                .deleteMany({
                    where: {
                        resultId:
                            result.id,
                    },
                });

            if (
                subjectResults.length >
                0
            ) {
                await tx.resultSubject
                    .createMany({
                        data:
                            subjectResults.map(
                                (
                                    subject
                                ) => ({
                                    resultId:
                                        result.id,

                                    ...subject,
                                })
                            ),
                    });
            }

            return tx.result
                .findUnique({
                    where: {
                        id:
                            result.id,
                    },

                    include: {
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

                        subjects: {
                            include: {
                                subject:
                                    true,
                            },

                            orderBy: {
                                subject: {
                                    name:
                                        "asc",
                                },
                            },
                        },
                    },
                });
        }
    );
}


// Marks a complete draft result as officially published.
export async function publishResultById(
    id
) {
    return prisma.result
        .update({
            where: {
                id,
            },

            data: {
                status:
                    "PUBLISHED",

                publishedAt:
                    new Date(),
            },

            include: {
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

                subjects: {
                    include: {
                        subject:
                            true,
                    },
                },
            },
        });
}


// Finds one result by its primary ID.
export async function findResultById(
    id
) {
    return prisma.result
        .findUnique({
            where: {
                id,
            },

            include: {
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

                subjects: {
                    include: {
                        subject:
                            true,
                    },
                },
            },
        });
}


// Returns generated results using optional academic filters.
export async function findResults({
    enrollmentId,
    studentId,
    termId,
    classId,
    quarter,
    status,
}) {
    const where = {};

    if (enrollmentId) {
        where.enrollmentId =
            enrollmentId;
    }

    if (quarter) {
        where.quarter =
            quarter;
    }

    if (status) {
        where.status =
            status;
    }

    const enrollment =
        {};

    if (studentId) {
        enrollment.studentId =
            studentId;
    }

    if (termId) {
        enrollment.termId =
            termId;
    }

    if (classId) {
        enrollment.classId =
            classId;
    }

    if (
        Object.keys(
            enrollment
        ).length > 0
    ) {
        where.enrollment =
            enrollment;
    }

    return prisma.result
        .findMany({
            where,

            include: {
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

                subjects: {
                    include: {
                        subject:
                            true,
                    },
                },
            },

            orderBy: {
                createdAt:
                    "desc",
            },
        });
}
