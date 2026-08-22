import prisma from "../../lib/prisma.js";

export async function findAttendanceById(id) {
    return prisma.attendance.findUnique({
        where: {
            id,
        },
    });
}

export async function findAttendanceByEnrollmentAndDate(
    enrollmentId,
    date
) {
    return prisma.attendance.findUnique({
        where: {
            enrollmentId_date: {
                enrollmentId,
                date,
            },
        },
    });
}

export async function createAttendance(data) {
    return prisma.attendance.create({
        data,
    });
}

export async function updateAttendance(id, data) {
    return prisma.attendance.update({
        where: {
            id,
        },
        data,
    });
}
