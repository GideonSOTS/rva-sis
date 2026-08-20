import prisma from "../../lib/prisma.js";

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

export async function assignSubjectToClass(
    classId,
    subjectId
) {
    return prisma.classSubject.create({
        data: {
            classId,
            subjectId,
        },
        include: {
            class: true,
            subject: true,
        },
    });
}

export async function findSubjectsByClassId(
    classId
) {
    return prisma.classSubject.findMany({
        where: {
            classId,
        },
        include: {
            subject: true,
        },
        orderBy: {
            subject: {
                name: "asc",
            },
        },
    });
}

export async function removeSubjectFromClass(
    classId,
    subjectId
) {
    return prisma.classSubject.delete({
        where: {
            classId_subjectId: {
                classId,
                subjectId,
            },
        },
    });
}