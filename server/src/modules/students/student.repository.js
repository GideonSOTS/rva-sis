import prisma from "../../lib/prisma.js";

export async function findStudentByAdmissionNo(admissionNo) {
    return prisma.student.findUnique({
        where: {
            admissionNo,
        },
    });
}

export async function createStudent(data) {
    return prisma.student.create({
        data,
    });
}