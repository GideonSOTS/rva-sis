import prisma from "../../lib/prisma.js";

export async function findParentById(parentId) {
    return prisma.user.findFirst({
        where: {
            id: parentId,
            role: "PARENT",
        },
    });
}

export async function findStudentsByParentId(parentId) {
    return prisma.studentParent.findMany({
        where: {
            parentId,
        },
        orderBy: {
            student: {
                firstName: "asc",
            },
        },
        include: {
            student: true,
        },
    });
}