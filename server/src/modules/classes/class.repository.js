/**
 * Class Repository Module
 *
 * Handles all database communication for Classes.
 *
 * Important access concept:
 *
 * Administrators can query the complete Class table.
 *
 * Teachers are connected to Classes through
 * TeacherClassAssignment records. Teacher-specific repository
 * functions therefore filter Classes through that relationship.
 */

import prisma from
    "../../lib/prisma.js";


const classInclude = {
    _count: {
        select: {
            enrollments:
                true,

            subjects:
                true,

            assessments:
                true,
        },
    },
};


// Creates a new Class record.
export async function createClass(
    data
) {
    return prisma.class.create({
        data,

        include:
            classInclude,
    });
}


// Finds one Class by ID without applying Teacher restrictions.
export async function findClassById(
    id
) {
    return prisma.class.findUnique({
        where: {
            id,
        },

        include:
            classInclude,
    });
}


// Finds a Class only when it is assigned to the specified Teacher
// for the specified Academic Year and Term.
export async function findTeacherAssignedClassById({
    classId,
    teacherId,
    academicYearId,
    termId,
}) {
    return prisma.class.findFirst({
        where: {
            id:
                classId,

            teacherClassAssignments: {
                some: {
                    teacherId,
                    academicYearId,
                    termId,
                },
            },
        },

        include:
            classInclude,
    });
}


// Finds duplicate Classes using the name + level combination.
export async function findClassByNameAndLevel(
    name,
    level
) {
    return prisma.class.findUnique({
        where: {
            name_level: {
                name,
                level,
            },
        },
    });
}


// Returns all Classes for unrestricted administrator access.
export async function findClasses(
    status
) {
    return prisma.class.findMany({
        where:
            status
                ? {
                    status,
                }
                : {},

        include:
            classInclude,

        orderBy: {
            name:
                "asc",
        },
    });
}


// Returns only Classes assigned to one Teacher
// for one Academic Year and Term.
export async function findTeacherAssignedClasses({
    teacherId,
    academicYearId,
    termId,
    status,
}) {
    return prisma.class.findMany({
        where: {
            ...(status
                ? {
                    status,
                }
                : {}),

            teacherClassAssignments: {
                some: {
                    teacherId,
                    academicYearId,
                    termId,
                },
            },
        },

        include:
            classInclude,

        orderBy: {
            name:
                "asc",
        },
    });
}


// Finds the Academic Year marked as current.
export async function findCurrentAcademicYear() {
    return prisma.academicYear.findFirst({
        where: {
            isCurrent:
                true,
        },

        select: {
            id:
                true,

            name:
                true,
        },
    });
}


// Finds the current Term inside an Academic Year.
export async function findCurrentTermForAcademicYear(
    academicYearId
) {
    return prisma.term.findFirst({
        where: {
            academicYearId,

            isCurrent:
                true,
        },

        select: {
            id:
                true,

            academicYearId:
                true,

            name:
                true,
        },
    });
}


// Finds a Term by ID so an explicitly selected period can be validated.
export async function findClassAccessTermById(
    termId
) {
    return prisma.term.findUnique({
        where: {
            id:
                termId,
        },

        select: {
            id:
                true,

            academicYearId:
                true,

            name:
                true,
        },
    });
}


// Updates Class information.
export async function updateClass(
    id,
    data
) {
    return prisma.class.update({
        where: {
            id,
        },

        data,

        include:
            classInclude,
    });
}


// Updates Class status.
export async function updateClassStatus(
    id,
    status
) {
    return prisma.class.update({
        where: {
            id,
        },

        data: {
            status,
        },

        include:
            classInclude,
    });
}