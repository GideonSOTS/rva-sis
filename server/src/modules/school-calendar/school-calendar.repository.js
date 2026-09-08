/**
 * School Calendar Repository
 *
 * Stores and retrieves date-specific school calendar overrides.
 *
 * Normal weekly rules are handled in the service layer:
 * - Monday to Friday are school days.
 * - Saturday and Sunday are closed.
 *
 * Database rows therefore represent exceptions only.
 */

import prisma from "../../lib/prisma.js";


// Finds one explicit School Calendar override by date.
export async function findSchoolCalendarDayByDate(
    date
) {
    return prisma.schoolCalendarDay.findUnique({
        where: {
            date,
        },
    });
}


// Finds one School Calendar override by ID.
export async function findSchoolCalendarDayById(
    id
) {
    return prisma.schoolCalendarDay.findUnique({
        where: {
            id,
        },
    });
}


// Returns all explicitly configured School Calendar overrides.
export async function findSchoolCalendarDays() {
    return prisma.schoolCalendarDay.findMany({
        orderBy: {
            date: "asc",
        },
    });
}


// Creates one School Calendar override.
export async function createSchoolCalendarDay(
    data
) {
    return prisma.schoolCalendarDay.create({
        data,
    });
}


// Updates one School Calendar override.
export async function updateSchoolCalendarDay(
    id,
    data
) {
    return prisma.schoolCalendarDay.update({
        where: {
            id,
        },

        data,
    });
}


// Deletes one School Calendar override.
export async function deleteSchoolCalendarDay(
    id
) {
    return prisma.schoolCalendarDay.delete({
        where: {
            id,
        },
    });
}
