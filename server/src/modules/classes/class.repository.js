import prisma from "../../lib/prisma.js";

export async function createClass(data) {
    return prisma.class.create({
        data,
    });
}

export async function findClassById(id) {
    return prisma.class.findUnique({
        where: {
            id,
        },
        include: {
            subjects: {
                include: {
                    subject: true,
                },
            },
        },
    });
}

export async function findClassByName(name) {
    return prisma.class.findUnique({
        where: {
            name,
        },
    });
}

export async function findClasses(status) {
    return prisma.class.findMany({
        where: status
            ? { status }
            : undefined,
        include: {
            subjects: {
                include: {
                    subject: true,
                },
            },
        },
        orderBy: {
            name: "asc",
        },
    });
}

export async function updateClass(id, data) {
    return prisma.class.update({
        where: {
            id,
        },
        data,
    });
}
