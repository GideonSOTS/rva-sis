import prisma from "../../lib/prisma.js";

export async function createSubject(data) {
    return prisma.subject.create({
        data,
    });
}

export async function findSubjectById(id) {
    return prisma.subject.findUnique({
        where: {
            id,
        },
        include: {
            classes: {
                include: {
                    class: true,
                },
            },
        },
    });
}

export async function findSubjectByCode(code) {
    return prisma.subject.findUnique({
        where: {
            code,
        },
    });
}

export async function findSubjects(status) {
    return prisma.subject.findMany({
        where: status
            ? { status }
            : undefined,
        include: {
            classes: {
                include: {
                    class: true,
                },
            },
        },
        orderBy: {
            name: "asc",
        },
    });
}

export async function updateSubject(id, data) {
    return prisma.subject.update({
        where: {
            id,
        },
        data,
    });
}


