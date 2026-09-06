/**
 * Assessment Repository Module
 *
 * Handles all Prisma/database operations for Assessments.
 *
 * Administrator queries may access the complete Assessment table.
 *
 * Teacher-specific queries restrict Assessments through the
 * Class.teacherClassAssignments relation for the relevant
 * Academic Year and Term.
 */

import prisma from "../../lib/prisma.js";


const assessmentInclude = {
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
};


// Finds one Assessment without applying role restrictions.
export async function findAssessmentById(
    id
) {
    return prisma.assessment.findUnique({
        where: {
            id,
        },

        include:
            assessmentInclude,
    });
}


// Finds duplicate Assessment definitions.
export async function findAssessmentByDefinition({
    classId,
    subjectId,
    termId,
    name,
}) {
    return prisma.assessment.findUnique({
        where: {
            classId_subjectId_termId_name: {
                classId,
                subjectId,
                termId,
                name,
            },
        },
    });
}


// Creates a new Assessment.
export async function createAssessment(
    data
) {
    return prisma.assessment.create({
        data,

        include:
            assessmentInclude,
    });
}


// Returns unrestricted Assessments for Administrator access.
export async function findAssessments({
    classId,
    subjectId,
    termId,
    type,
    quarter,
    status,
}) {
    const where = {};


    if (classId) {
        where.classId =
            classId;
    }


    if (subjectId) {
        where.subjectId =
            subjectId;
    }


    if (termId) {
        where.termId =
            termId;
    }


    if (type) {
        where.type =
            type;
    }


    if (quarter) {
        where.quarter =
            quarter;
    }


    if (status) {
        where.status =
            status;
    } else {
        where.status = {
            not:
                "ARCHIVED",
        };
    }


    return prisma.assessment.findMany({
        where,

        include:
            assessmentInclude,

        orderBy: [
            {
                createdAt:
                    "desc",
            },
        ],
    });
}


// Returns only Assessments belonging to Classes assigned to a Teacher.
export async function findTeacherAccessibleAssessments({
    teacherId,
    academicYearId,
    termId,
    classId,
    subjectId,
    type,
    quarter,
    status,
}) {
    const where = {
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


    if (classId) {
        where.classId =
            classId;
    }


    if (subjectId) {
        where.subjectId =
            subjectId;
    }


    if (type) {
        where.type =
            type;
    }


    if (quarter) {
        where.quarter =
            quarter;
    }


    if (status) {
        where.status =
            status;
    } else {
        where.status = {
            not:
                "ARCHIVED",
        };
    }


    return prisma.assessment.findMany({
        where,

        include:
            assessmentInclude,

        orderBy: [
            {
                createdAt:
                    "desc",
            },
        ],
    });
}


// Updates an Assessment.
export async function updateAssessment(
    id,
    data
) {
    return prisma.assessment.update({
        where: {
            id,
        },

        data,

        include:
            assessmentInclude,
    });
}


// Archives an Assessment.
export async function archiveAssessment(
    id
) {
    return prisma.assessment.update({
        where: {
            id,
        },

        data: {
            status:
                "ARCHIVED",
        },
    });
}


// Finds a Subject assigned to a Class.
export async function findClassSubject(
    classId,
    subjectId
) {
    return prisma.classSubject.findUnique({
        where: {
            classId_subjectId: {
                classId,
                subjectId,
            },
        },
    });
}


// Finds a Class by ID.
export async function findClassById(
    id
) {
    return prisma.class.findUnique({
        where: {
            id,
        },
    });
}


// Finds a Subject by ID.
export async function findSubjectById(
    id
) {
    return prisma.subject.findUnique({
        where: {
            id,
        },
    });
}


// Finds a Term by ID.
export async function findTermById(
    id
) {
    return prisma.term.findUnique({
        where: {
            id,
        },
    });
}
