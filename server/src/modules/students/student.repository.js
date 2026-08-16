/**
 * Repository interfaces express and prisma
 */

import prisma from "../../lib/prisma.js";

export async function findStudentByAdmissionNo(admissionNo) {
    return prisma.student.findUnique({
        where: {
            admissionNo,
        },
    });
}

export async function findStudentById(id) {
    return prisma.student.findUnique({
        where: {
            id,
        },
    });
}


export async function createStudent(data) {
    return prisma.student.create({
        data,
    });
}

export async function findStudents({
    skip,
    take,
    search,
    status,
}) {
   const where = {
    status: {
        not: "ARCHIVED",
    },
};


    if (search) {
        where.OR = [
            {
                firstName: {
                    contains: search,
                },
            },
            {
                lastName: {
                    contains: search,
                },
            },
            {
                admissionNo: {
                    contains: search,
                },
            },
        ];
    }

   if (status) {
    where.status = status;
} else {
    where.status = {
        not: "ARCHIVED",
    };
}

    const [students, total] = await Promise.all([
        prisma.student.findMany({
            where,
            skip,
            take,
            orderBy: {
                createdAt: "desc",
            },
        }),

        prisma.student.count({
            where,
        }),
    ]);

    return {
        students,
        total,
    };
}

export async function updateStudent(id, data) {
    return prisma.student.update({
        where: {
            id,
        },
        data,
    });
}

export async function archiveStudent(id) {
    return prisma.student.update({
        where: {
            id,
        },
        data: {
            status: "ARCHIVED",
        },
    });
}