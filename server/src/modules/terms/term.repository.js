import prisma from "../../lib/prisma.js";

export async function createTerm(data) {
    return prisma.term.create({
        data,
        include: {
            academicYear: true,
        },
    });
}

export async function findTermById(id) {
    return prisma.term.findUnique({
        where: {
            id,
        },
        include: {
            academicYear: true,
        },
    });
}

export async function findTermByName(
    academicYearId,
    name
) {
    return prisma.term.findUnique({
        where: {
            academicYearId_name: {
                academicYearId,
                name,
            },
        },
    });
}

export async function findTerms({
    academicYearId,
    status,
}) {
    const where = {};

    if (academicYearId) {
        where.academicYearId =
            academicYearId;
    }

    if (status) {
        where.status = status;
    }

    return prisma.term.findMany({
        where,
        include: {
            academicYear: true,
        },
        orderBy: {
            startDate: "asc",
        },
    });
}

export async function updateTerm(id, data) {
    return prisma.term.update({
        where: {
            id,
        },
        data,
        include: {
            academicYear: true,
        },
    });
}

export async function setTermCurrent(
    id,
    academicYearId
) {
    return prisma.$transaction(async (tx) => {
        await tx.term.updateMany({
            where: {
                academicYearId,
                isCurrent: true,
                NOT: {
                    id,
                },
            },
            data: {
                isCurrent: false,
            },
        });

        return tx.term.update({
            where: {
                id,
            },
            data: {
                isCurrent: true,
            },
            include: {
                academicYear: true,
            },
        });
    });
}
