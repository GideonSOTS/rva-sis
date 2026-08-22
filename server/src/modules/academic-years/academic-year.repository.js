import prisma from "../../lib/prisma.js";

export async function setAcademicYearCurrent(id) {
    return prisma.$transaction(async (tx) => {
        await tx.academicYear.updateMany({
            where: {
                isCurrent: true,
                NOT: {
                    id,
                },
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
            },
        });
    });
}

export async function findAcademicYearById(id) {
    return prisma.academicYear.findUnique({
        where: {
            id,
        },
    });
}

export async function findAcademicYearByName(name) {
    return prisma.academicYear.findUnique({
        where: {
            name,
        },
    });
}

export async function createAcademicYear(data) {
    return prisma.academicYear.create({
        data,
    });
}

export async function findAcademicYears(status) {
    return prisma.academicYear.findMany({
        where: status
            ? { status }
            : undefined,
        orderBy: {
            startDate: "desc",
        },
    });
}

export async function updateAcademicYear(id, data) {
    return prisma.academicYear.update({
        where: {
            id,
        },
        data,
    });
}

