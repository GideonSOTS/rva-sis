/**
 * Teacher Assignment Repository
 *
 * Contains database operations for Teacher ↔ Class assignments.
 *
 * An assignment is scoped by Academic Year and Term so old class
 * responsibilities do not automatically carry into a new school period.
 */

import prisma from "../../lib/prisma.js";


// Finds a User that may be selected as a Teacher.
export async function findTeacherById(
    teacherId
) {
    return prisma.user.findUnique({
        where: {
            id: teacherId,
        },

        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
        },
    });
}


// Finds one Class.
export async function findAssignmentClassById(
    classId
) {
    return prisma.class.findUnique({
        where: {
            id: classId,
        },
    });
}


// Finds one Academic Year.
export async function findAssignmentAcademicYearById(
    academicYearId
) {
    return prisma.academicYear.findUnique({
        where: {
            id: academicYearId,
        },
    });
}


// Finds one Term.
export async function findAssignmentTermById(
    termId
) {
    return prisma.term.findUnique({
        where: {
            id: termId,
        },
    });
}


// Finds an exact Teacher/Class/AcademicYear/Term assignment.
export async function findDuplicateTeacherAssignment({
    teacherId,
    classId,
    academicYearId,
    termId,
}) {
    return prisma.teacherClassAssignment.findUnique({
        where: {
            teacherId_classId_academicYearId_termId: {
                teacherId,
                classId,
                academicYearId,
                termId,
            },
        },
    });
}


// Creates a Teacher ↔ Class assignment.
export async function createTeacherAssignment(
    data
) {
    return prisma.teacherClassAssignment.create({
        data,

        include: {
            teacher: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    role: true,
                },
            },

            class: true,
            academicYear: true,
            term: true,
        },
    });
}


// Returns Teacher ↔ Class assignments using optional filters.
export async function findTeacherAssignments({
    teacherId,
    classId,
    academicYearId,
    termId,
}) {
    const where = {};

    if (teacherId !== undefined) {
        where.teacherId = teacherId;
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

    return prisma.teacherClassAssignment.findMany({
        where,

        include: {
            teacher: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    role: true,
                },
            },

            class: true,
            academicYear: true,
            term: true,
        },

        orderBy: [
            {
                academicYearId: "desc",
            },
            {
                termId: "desc",
            },
            {
                classId: "asc",
            },
            {
                teacherId: "asc",
            },
        ],
    });
}


// Finds one assignment by ID.
export async function findTeacherAssignmentById(
    id
) {
    return prisma.teacherClassAssignment.findUnique({
        where: {
            id,
        },

        include: {
            teacher: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    role: true,
                },
            },

            class: true,
            academicYear: true,
            term: true,
        },
    });
}


// Removes one Teacher ↔ Class assignment.
export async function deleteTeacherAssignment(
    id
) {
    return prisma.teacherClassAssignment.delete({
        where: {
            id,
        },
    });
}
