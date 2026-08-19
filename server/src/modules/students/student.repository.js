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

export async function findStudentParent(
    studentId,
    parentId
) {
    return prisma.studentParent.findUnique({
        where: {
            studentId_parentId: {
                studentId,
                parentId,
            },
        },
    });
}

export async function createStudentParent(data) {
    return prisma.studentParent.create({
        data,
    });
}

export async function findStudentParents(studentId) {
    return prisma.studentParent.findMany({
        where: {
            studentId,
        },
        orderBy: {
            isPrimary: "desc",
        },
        include: {
            parent: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                },
            },
        },
    });
}
export async function createStudentParentWithPrimaryHandling(data) {
    return prisma.$transaction(async (tx) => {
        if (data.isPrimary) {
            await tx.studentParent.updateMany({
                where: {
                    studentId: data.studentId,
                    isPrimary: true,
                },
                data: {
                    isPrimary: false,
                },
            });
        }

        return tx.studentParent.create({
            data,
            include: {
                parent: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true,
                    },
                },
            },
        });
    });
}
