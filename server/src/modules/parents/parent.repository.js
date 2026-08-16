import prisma from "../../lib/prisma.js";

export async function createParentProfile(data) {
    return prisma.parentProfile.create({
        data,
    });
}

export async function findParentProfileByUserId(userId) {
    return prisma.parentProfile.findUnique({
        where: {
            userId,
        },
    });
}
