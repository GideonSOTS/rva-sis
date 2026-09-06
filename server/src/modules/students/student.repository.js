/**
 * Student Repository Module
 *
 * Handles database operations for Students and Student-Parent
 * relationships.
 *
 * Teacher-specific queries restrict Students through Enrollment
 * records whose Classes are assigned to the Teacher for the
 * relevant Academic Year and Term.
 */

import prisma from "../../lib/prisma.js";


// Finds a Student by admission number.
export async function findStudentByAdmissionNo(
    admissionNo
) {
    return prisma.student.findUnique({
        where: {
            admissionNo,
        },
    });
}


// Finds a Student by ID without role restrictions.
export async function findStudentById(
    id
) {
    return prisma.student.findUnique({
        where: {
            id,
        },
    });
}


// Finds a Student only when the Teacher has access through an Enrollment.
export async function findTeacherAccessibleStudentById({
    studentId,
    teacherId,
    academicYearId,
    termId,
}) {
    return prisma.student.findFirst({
        where: {
            id:
                studentId,

            enrollments: {
                some: {
                    academicYearId,
                    termId,

                    class: {
                        teacherClassAssignments: {
                            some: {
                                teacherId,
                                academicYearId,
                                termId,
                            },
                        },
                    },
                },
            },
        },
    });
}


// Creates a Student record.
export async function createStudent(
    data
) {
    return prisma.student.create({
        data,
    });
}


// Returns Students for unrestricted Administrator access.
export async function findStudents({
    skip,
    take,
    search,
    status,
}) {
    const where = {
        status: {
            not:
                "ARCHIVED",
        },
    };


    if (search) {
        where.OR = [
            {
                firstName: {
                    contains:
                        search,
                },
            },
            {
                lastName: {
                    contains:
                        search,
                },
            },
            {
                admissionNo: {
                    contains:
                        search,
                },
            },
        ];
    }


    if (status) {
        where.status =
            status;
    }


    const [
        students,
        total,
    ] = await Promise.all([
        prisma.student.findMany({
            where,

            skip,

            take,

            orderBy: {
                createdAt:
                    "desc",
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


// Returns only Students enrolled in Classes assigned to the Teacher.
export async function findTeacherAccessibleStudents({
    teacherId,
    academicYearId,
    termId,
    skip,
    take,
    search,
    status,
}) {
    const where = {
        status: status
            ? status
            : {
                not:
                    "ARCHIVED",
            },

        enrollments: {
            some: {
                academicYearId,
                termId,

                class: {
                    teacherClassAssignments: {
                        some: {
                            teacherId,
                            academicYearId,
                            termId,
                        },
                    },
                },
            },
        },
    };


    if (search) {
        where.OR = [
            {
                firstName: {
                    contains:
                        search,
                },
            },
            {
                lastName: {
                    contains:
                        search,
                },
            },
            {
                admissionNo: {
                    contains:
                        search,
                },
            },
        ];
    }


    const [
        students,
        total,
    ] = await Promise.all([
        prisma.student.findMany({
            where,

            skip,

            take,

            orderBy: {
                createdAt:
                    "desc",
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


// Updates Student information.
export async function updateStudent(
    id,
    data
) {
    return prisma.student.update({
        where: {
            id,
        },

        data,
    });
}


// Archives a Student.
export async function archiveStudent(
    id
) {
    return prisma.student.update({
        where: {
            id,
        },

        data: {
            status:
                "ARCHIVED",
        },
    });
}


// Finds an existing Student-Parent relationship.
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


// Creates a Student-Parent relationship.
export async function createStudentParent(
    data
) {
    return prisma.studentParent.create({
        data,
    });
}


// Returns Parents linked to one Student.
export async function findStudentParents(
    studentId
) {
    return prisma.studentParent.findMany({
        where: {
            studentId,
        },

        orderBy: {
            isPrimary:
                "desc",
        },

        include: {
            parent: {
                select: {
                    id:
                        true,

                    name:
                        true,

                    email:
                        true,

                    role:
                        true,
                },
            },
        },
    });
}


// Creates a Parent relationship while maintaining one primary guardian.
export async function createStudentParentWithPrimaryHandling(
    data
) {
    return prisma.$transaction(
        async (
            tx
        ) => {
            if (
                data.isPrimary
            ) {
                await tx.studentParent.updateMany({
                    where: {
                        studentId:
                            data.studentId,

                        isPrimary:
                            true,
                    },

                    data: {
                        isPrimary:
                            false,
                    },
                });
            }


            return tx.studentParent.create({
                data,

                include: {
                    parent: {
                        select: {
                            id:
                                true,

                            name:
                                true,

                            email:
                                true,

                            role:
                                true,
                        },
                    },
                },
            });
        }
    );
}
