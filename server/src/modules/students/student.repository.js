import prisma from "../../lib/prisma.js";

export async function createStudent(data) {
    return prisma.student.create({
        data,
    });
}