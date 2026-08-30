import prisma from "../../lib/prisma.js";

export async function findAssessmentById(id) {
    return prisma.assessment.findUnique({
        where: {
            id,
        },

        include: {
            class: true,
            subject: true,
            term: {
                include: {
                    academicYear: true,
                },
            },
        },
    });
}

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

export async function createAssessment(data) {
    return prisma.assessment.create({
        data,

        include: {
            class: true,
            subject: true,
            term: {
                include: {
                    academicYear: true,
                },
            },
        },
    });
}

// Finds assessments using optional academic and reporting-quarter filters.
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
        where.classId = classId;
    }

    if (subjectId) {
        where.subjectId = subjectId;
    }

    if (termId) {
        where.termId = termId;
    }

    if (type) {
        where.type = type;
    }

    if (quarter) {
    where.quarter =
        quarter;
}


    if (status) {
        where.status = status;
    } else {
        where.status = {
            not: "ARCHIVED",
        };
    }

    return prisma.assessment.findMany({
        where,

        include: {
            class: true,
            subject: true,
            term: {
                include: {
                    academicYear: true,
                },
            },
        },

        orderBy: [
            {
                createdAt: "desc",
            },
        ],
    });
}

export async function updateAssessment(id, data) {
    return prisma.assessment.update({
        where: {
            id,
        },

        data,

        include: {
            class: true,
            subject: true,
            term: {
                include: {
                    academicYear: true,
                },
            },
        },
    });
}

export async function archiveAssessment(id) {
    return prisma.assessment.update({
        where: {
            id,
        },

        data: {
            status: "ARCHIVED",
        },
    });
}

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

export async function findClassById(id) {
    return prisma.class.findUnique({
        where: {
            id,
        },
    });
}

export async function findSubjectById(id) {
    return prisma.subject.findUnique({
        where: {
            id,
        },
    });
}

export async function findTermById(id) {
    return prisma.term.findUnique({
        where: {
            id,
        },
    });
}
