import prisma from "../../lib/prisma.js";

export async function findParentById(parentId) {
    return prisma.user.findFirst({
        where: {
            id: parentId,
            role: "PARENT",
        },
    });
}