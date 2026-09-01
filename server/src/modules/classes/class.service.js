/**
 * Class Service Module
 *
 * Contains Class business rules.
 *
 * Important rules:
 *
 * 1. Duplicate class names and levels are not allowed.
 * 2. Archived classes cannot receive new enrollments.
 * 3. Classes with historical records are never deleted.
 * 4. Archive is used instead of deletion.
 */

import {
    AppError,
} from "../../utils/AppError.js";


import {
    createClass,
    findClassById,
    findClassByNameAndLevel,
    findClasses,
    updateClass,
    updateClassStatus,
} from "./class.repository.js";


import {
    CLASS_LEVEL_MAP,
} from "./class.constants.js";


// Creates a new Class after validating duplicates.
export async function createClassService(
    data
) {
    validateClassLevel(
    data.name,
    data.level
);


    const existing =
        await findClassByNameAndLevel(
            data.name,
            data.level
        );


    if (existing) {

        throw new AppError(

            "This class already exists.",

            409

        );

    }


    return createClass({

        name:
            data.name,

        level:
            data.level,

        status:
            "ACTIVE",

    });

}


// Returns Classes.
export async function getClassesService(
    status
) {

    return findClasses(
        status
    );

}


// Returns one Class.
export async function getClassByIdService(
    id
) {

    const classData =
        await findClassById(
            id
        );


    if (!classData) {

        throw new AppError(

            "Class not found.",

            404

        );

    }


    return classData;

}


// Updates Class details.
export async function updateClassService(
    id,
    data
) {

    const existing =
        await findClassById(
            id
        );


    if (!existing) {

        throw new AppError(

            "Class not found.",

            404

        );

    }



    const name =
        data.name ??
        existing.name;


    const level =
        data.level ??
        existing.level;

        validateClassLevel(
    name,
    level
);




    const duplicate =
        await findClassByNameAndLevel(

            name,

            level

        );



    if (

        duplicate &&
        duplicate.id !== id

    ) {

        throw new AppError(

            "Another class already uses this name and level.",

            409

        );

    }



    return updateClass(

        id,

        {

            name,

            level,

        }

    );

}


// Archives or restores a Class.
export async function updateClassStatusService(
    id,
    status
) {

    const existing =
        await findClassById(
            id
        );


    if (!existing) {

        throw new AppError(

            "Class not found.",

            404

        );

    }
    return updateClassStatus(

        id,

        status

    );

}

function validateClassLevel(
    name,
    level
) {

    const allowedClasses =
        CLASS_LEVEL_MAP[level];


    if (
        !allowedClasses ||
        !allowedClasses.includes(name)
    ) {

        throw new AppError(
            `${name} does not belong to ${level}.`,
            400
        );

    }

}

/**
 * Ensures the selected class name belongs to the selected educational level.
 *
 * Example:
 *
 * Basic One + Lower Basic ✅
 *
 * Basic One + Upper Basic ❌
 *
 * This prevents incorrect academic classification.
 */
function validateClassLevel(
    name,
    level
) {

    const allowedClasses =
        CLASS_LEVEL_MAP[level];


    if (
        !allowedClasses ||
        !allowedClasses.includes(name)
    ) {

        throw new AppError(

            `${name} does not belong to ${level}.`,

            400

        );

    }

}
