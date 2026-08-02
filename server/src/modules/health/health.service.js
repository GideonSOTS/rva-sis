import prisma from "../../lib/prisma.js";
export async function getHealthStatus() {
    await prisma.$queryRaw`SELECT 1`;

    return {
        status: "ok",
        database: "connected"
    };
}
