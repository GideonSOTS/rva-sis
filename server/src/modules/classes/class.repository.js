/**
 * Class Repository Module
 *
 * Handles all database communication for Classes.
 *
 * This layer does not contain business decisions.
 *
 * It only reads and writes data using Prisma.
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


// Finds one Class by ID.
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


// Finds duplicate Classes.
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


// Returns all Classes with optional status filter.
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
