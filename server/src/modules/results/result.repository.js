/**
 * Result Repository Module
 *
 * Contains all Prisma/database operations used by Results.
 *
 * ADMIN queries may access every Result.
 *
 * TEACHER queries are restricted through
 * Class.teacherClassAssignments for the relevant
 * Academic Year and Term.
 *
 * Access control is ultimately enforced by result.service.js,
 * while this repository provides the role-aware database queries.
 */

import prisma from
    "../../lib/prisma.js";


// Defines the standard Result include structure used throughout the module.
const resultInclude = {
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
};


// Finds the complete Enrollment context required for Result calculations.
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


// Checks whether a Teacher is assigned to a specific Class and school period.
export async function findTeacherResultAssignment({
    teacherId,
    classId,
    academicYearId,
    termId,
}) {
    return prisma.teacherClassAssignment
        .findFirst({
            where: {
                teacherId,
                classId,
                academicYearId,
                termId,
            },
        });
}


// Finds all active Assessments expected for a Class and cumulative quarter range.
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


// Finds the Student's Score records participating in a Result.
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


// Finds one generated Result using Enrollment and Quarter.
export async function findResultByEnrollmentAndQuarter(
    enrollmentId,
    quarter
) {
    return prisma.result
        .findUnique({
            where: {
                enrollmentId_quarter: {
                    enrollmentId,
                    quarter,
                },
            },

            include:
                resultInclude,
        });
}


// Creates or refreshes a DRAFT Result and replaces its subject calculations atomically.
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
        async (
            tx
        ) => {
            const result =
                await tx.result
                    .upsert({
                        where: {
                            enrollmentId_quarter: {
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

                    include:
                        resultInclude,
                });
        }
    );
}


// Marks a completed draft Result as officially published.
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

            include:
                resultInclude,
        });
}


// Finds one Result by primary ID without role restrictions.
export async function findResultById(
    id
) {
    return prisma.result
        .findUnique({
            where: {
                id,
            },

            include:
                resultInclude,
        });
}


// Returns unrestricted Results for Administrator access.
export async function findResults({
    enrollmentId,
    studentId,
    termId,
    classId,
    quarter,
    status,
}) {
    const where = {};


    if (
        enrollmentId
    ) {
        where.enrollmentId =
            enrollmentId;
    }


    if (
        quarter
    ) {
        where.quarter =
            quarter;
    }


    if (
        status
    ) {
        where.status =
            status;
    }


    const enrollmentWhere =
        {};


    if (
        studentId
    ) {
        enrollmentWhere.studentId =
            studentId;
    }


    if (
        termId
    ) {
        enrollmentWhere.termId =
            termId;
    }


    if (
        classId
    ) {
        enrollmentWhere.classId =
            classId;
    }


    if (
        Object.keys(
            enrollmentWhere
        ).length >
        0
    ) {
        where.enrollment =
            enrollmentWhere;
    }


    return prisma.result
        .findMany({
            where,

            include:
                resultInclude,

            orderBy: {
                createdAt:
                    "desc",
            },
        });
}


// Returns only Results belonging to Classes assigned to a Teacher
// for the resolved current Academic Year and Term.
export async function findTeacherAccessibleResults({
    teacherId,
    academicYearId,
    termId,
    enrollmentId,
    studentId,
    classId,
    quarter,
    status,
}) {
    const where = {
        enrollment: {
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
    };


    if (
        enrollmentId
    ) {
        where.enrollmentId =
            enrollmentId;
    }


    if (
        quarter
    ) {
        where.quarter =
            quarter;
    }


    if (
        status
    ) {
        where.status =
            status;
    }


    if (
        studentId
    ) {
        where.enrollment.studentId =
            studentId;
    }


    if (
        classId
    ) {
        where.enrollment.classId =
            classId;
    }


    return prisma.result
        .findMany({
            where,

            include:
                resultInclude,

            orderBy: {
                createdAt:
                    "desc",
            },
        });
}

// Returns only published Results belonging to Students
// linked to the authenticated Parent.
// Returns only published Results belonging to Students
// linked to the authenticated Parent.
export async function findParentAccessibleResults({
    parentId,
    studentId,
    termId,
    classId,
    quarter,
}) {
    const where = {
        status:
            "PUBLISHED",

        enrollment: {
            student: {
                studentParents: {
                    some: {
                        parentId,
                    },
                },
            },
        },
    };


    if (
        studentId
    ) {
        where.enrollment.studentId =
            studentId;
    }


    if (
        termId
    ) {
        where.enrollment.termId =
            termId;
    }


    if (
        classId
    ) {
        where.enrollment.classId =
            classId;
    }


    if (
        quarter
    ) {
        where.quarter =
            quarter;
    }


    return prisma.result.findMany({
        where,

        include:
            resultInclude,

        orderBy: {
            createdAt:
                "desc",
        },
    });
}


// Finds one published Result only when its Student
// is linked to the authenticated Parent.
export async function findParentAccessibleResultById({
    resultId,
    parentId,
}) {
    return prisma.result.findFirst({
        where: {
            id:
                resultId,

            status:
                "PUBLISHED",

            enrollment: {
                student: {
                    studentParents: {
                        some: {
                            parentId,
                        },
                    },
                },
            },
        },

        include:
            resultInclude,
    });
}