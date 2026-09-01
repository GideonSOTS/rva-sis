/**
 * Academic Year Repository Module
 *
 * This module contains all Prisma database operations used by
 * the Academic Year feature.
 *
 * It performs database reads and writes only.
 *
 * Business decisions such as:
 * - preventing overlapping years
 * - protecting the current year
 * - deciding which year becomes current
 *
 * belong in academic-year.service.js.
 */

import prisma from
    "../../lib/prisma.js";


// Finds one academic year using its database ID.
export async function findAcademicYearById(
    id
) {
    return prisma.academicYear
        .findUnique({
            where: {
                id,
            },

            include: {
                terms: {
                    orderBy: {
                        startDate:
                            "asc",
                    },
                },
            },
        });
}


// Finds one academic year by its unique session name.
export async function findAcademicYearByName(
    name
) {
    return prisma.academicYear
        .findUnique({
            where: {
                name,
            },
        });
}


// Returns academic years using optional status/current filters.
export async function findAcademicYears({
    status,
    isCurrent,
} = {}) {
    const where = {};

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

    return prisma.academicYear
        .findMany({
            where,

            include: {
                terms: {
                    orderBy: {
                        startDate:
                            "asc",
                    },
                },
            },

            orderBy: {
                startDate:
                    "desc",
            },
        });
}


// Finds another academic year whose dates overlap a proposed date range.
export async function findOverlappingAcademicYear({
    startDate,
    endDate,
    excludeId,
}) {
    const where = {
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

    return prisma.academicYear
        .findFirst({
            where,
        });
}


// Creates a new academic-year record.
export async function createAcademicYear(
    data
) {
    return prisma.academicYear
        .create({
            data,

            include: {
                terms: true,
            },
        });
}


// Updates editable information on an existing academic year.
export async function updateAcademicYear(
    id,
    data
) {
    return prisma.academicYear
        .update({
            where: {
                id,
            },

            data,

            include: {
                terms: true,
            },
        });
}


// Updates whether an academic year is active or archived.
export async function updateAcademicYearStatus(
    id,
    status
) {
    return prisma.academicYear
        .update({
            where: {
                id,
            },

            data: {
                status,
            },

            include: {
                terms: true,
            },
        });
}


// Makes one Academic Year current and clears any old current-term context.
export async function makeAcademicYearCurrent(
    id
) {
    return prisma.$transaction(
        async (tx) => {
            // Only one Academic Year may be current.
            await tx.academicYear.updateMany({
                where: {
                    isCurrent: true,
                },

                data: {
                    isCurrent: false,
                },
            });

            /*
             * A Term belongs to an Academic Year.
             *
             * When the current Academic Year changes, the previously
             * current Term must also stop being current. The administrator
             * will explicitly select the current Term for the new session.
             */
            await tx.term.updateMany({
                where: {
                    isCurrent: true,
                },

                data: {
                    isCurrent: false,
                },
            });

            return tx.academicYear.update({
                where: {
                    id,
                },

                data: {
                    isCurrent: true,
                    status: "ACTIVE",
                },

                include: {
                    terms: true,
                },
            });
        }
    );
}

