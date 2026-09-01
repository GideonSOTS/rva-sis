/**
 * Term Repository Module
 *
 * This module contains Prisma database operations for Terms.
 *
 * It only reads and writes data.
 *
 * Rules such as:
 * - valid term order
 * - no overlapping dates
 * - current Academic Year requirements
 * - archive restrictions
 *
 * belong inside term.service.js.
 */

import prisma from
    "../../lib/prisma.js";

const termInclude = {
    academicYear:
        true,

    _count: {
        select: {
            enrollments:
                true,

            assessments:
                true,
        },
    },
};


// Creates a new Term after the service layer has validated it.
export async function createTerm(
    data
) {
    return prisma.term.create({
        data,

        include:
            termInclude,
    });
}


// Finds one Term and its Academic Year context.
export async function findTermById(
    id
) {
    return prisma.term.findUnique({
        where: {
            id,
        },

        include:
            termInclude,
    });
}


// Finds one named Term inside a particular Academic Year.
export async function findTermByName(
    academicYearId,
    name
) {
    return prisma.term.findUnique({
        where: {
            academicYearId_name:
                {
                    academicYearId,
                    name,
                },
        },

        include:
            termInclude,
    });
}


// Returns Terms using optional Academic Year, status and current filters.
export async function findTerms({
    academicYearId,
    status,
    isCurrent,
} = {}) {
    const where = {};

    if (academicYearId) {
        where.academicYearId =
            academicYearId;
    }

    if (status) {
        where.status =
            status;
    }

    if (
        isCurrent !==
        undefined
    ) {
        where.isCurrent =
            isCurrent;
    }

    return prisma.term.findMany({
        where,

        include:
            termInclude,

        orderBy: {
            startDate:
                "asc",
        },
    });
}


// Finds another Term whose dates overlap a proposed Term date range.
export async function findOverlappingTerm({
    academicYearId,
    startDate,
    endDate,
    excludeId,
}) {
    const where = {
        academicYearId,

        startDate: {
            lte:
                endDate,
        },

        endDate: {
            gte:
                startDate,
        },
    };

    if (excludeId) {
        where.id = {
            not:
                excludeId,
        };
    }

    return prisma.term.findFirst({
        where,

        include:
            termInclude,
    });
}


// Updates editable Term information.
export async function updateTerm(
    id,
    data
) {
    return prisma.term.update({
        where: {
            id,
        },

        data,

        include:
            termInclude,
    });
}


// Ensures only one Term in the entire SIS is marked current.
export async function setTermCurrent(
    id
) {
    return prisma.$transaction(
        async (tx) => {
            await tx.term.updateMany({
                where: {
                    isCurrent:
                        true,
                },

                data: {
                    isCurrent:
                        false,
                },
            });

            return tx.term.update({
                where: {
                    id,
                },

                data: {
                    isCurrent:
                        true,

                    status:
                        "ACTIVE",
                },

                include:
                    termInclude,
            });
        }
    );
}


// Archives or restores a Term without deleting its academic records.
export async function updateTermStatus(
    id,
    status
) {
    return prisma.term.update({
        where: {
            id,
        },

        data: {
            status,
        },

        include:
            termInclude,
    });
}
