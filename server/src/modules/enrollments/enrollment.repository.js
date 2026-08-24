import prisma from "../../lib/prisma.js";

export async function findEnrollmentById(id) {
    return prisma.enrollment.findUnique({
        where: {
            id,
        },
        include: {
            student: true,
            class: true,
            academicYear: true,
            term: true,
        },
    });
}

export async function findEnrollmentsByIds(ids) {
    return prisma.enrollment.findMany({
        where: {
            id: {
                in: ids,
            },
        },
    });
}

export async function findEnrollmentByPeriod(
    studentId,
    academicYearId,
    termId
) {
    return prisma.enrollment.findUnique({
        where: {
            studentId_academicYearId_termId: {
                studentId,
                academicYearId,
                termId,
            },
        },
    });
}

export async function createEnrollment(data) {
    return prisma.enrollment.create({
        data,
        include: {
            student: true,
            class: true,
            academicYear: true,
            term: true,
        },
    });
}

export async function findEnrollments({
    studentId,
    classId,
    academicYearId,
    termId,
    status,
}) {
    const where = {};

    if (studentId !== undefined) {
        where.studentId = studentId;
    }

    if (classId !== undefined) {
        where.classId = classId;
    }

    if (academicYearId !== undefined) {
        where.academicYearId = academicYearId;
    }

    if (termId !== undefined) {
        where.termId = termId;
    }

    if (status !== undefined) {
        where.status = status;
    }

    return prisma.enrollment.findMany({
        where,
        include: {
            student: true,
            class: true,
            academicYear: true,
            term: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });
}

export async function updateEnrollmentStatus(
    id,
    status
) {
    return prisma.enrollment.update({
        where: {
            id,
        },
        data: {
            status,
        },
        include: {
            student: true,
            class: true,
            academicYear: true,
            term: true,
        },
    });
}
