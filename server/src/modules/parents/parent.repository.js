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

export async function findParentProfileByUserId(userId) {
    return prisma.parentProfile.findUnique({
        where: {
            userId,
        },
    });
}

export async function findParents() {
    return prisma.user.findMany({
        where: {
            role: "PARENT",
        },
        select: {
            id: true,
            name: true,
            email: true,
            parentProfile: {
                select: {
                    phone: true,
                },
            },
        },
        orderBy: {
            name: "asc",
        },
    });
}


export async function createParentProfile(data) {
    return prisma.parentProfile.create({
        data,
    });
}

export async function updateParentProfile(userId, data) {
    return prisma.parentProfile.update({
        where: {
            userId,
        },
        data,
    });
}
