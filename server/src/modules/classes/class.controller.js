/**
 * Class Controller Module
 *
 * Handles HTTP requests related to Classes.
 *
 * The authenticated User is passed into the service layer.
 * This allows the service layer to distinguish between:
 *
 * ADMIN:
 * - unrestricted Class access
 *
 * TEACHER:
 * - assigned Class access only
 */

import {
    createClassService,
    getClassByIdService,
    getClassesService,
    updateClassService,
    updateClassStatusService,
} from "./class.service.js";


import {
    createClassSchema,
    updateClassSchema,
    updateClassStatusSchema,
} from "./class.validation.js";


// Converts route parameters into valid positive numeric IDs.
function parseId(
    value
) {
    const id =
        Number(
            value
        );


    if (
        !Number.isInteger(
            id
        ) ||
        id <= 0
    ) {
        return null;
    }


    return id;
}


// Gets Classes available to the authenticated User.
export async function getClasses(
    req,
    res,
    next
) {
    try {
        const classes =
            await getClassesService({
                user:
                    req.user,

                status:
                    req.query.status,

                academicYearId:
                    req.query.academicYearId,

                termId:
                    req.query.termId,
            });


        return res
            .status(200)
            .json({
                classes,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Gets one Class only when the authenticated User has permission.
export async function getClassById(
    req,
    res,
    next
) {
    const id =
        parseId(
            req.params.id
        );


    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid class ID.",
            });
    }


    try {
        const classData =
            await getClassByIdService({
                id,

                user:
                    req.user,

                academicYearId:
                    req.query.academicYearId,

                termId:
                    req.query.termId,
            });


        return res
            .status(200)
            .json({
                class:
                    classData,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Creates a new Class.
export async function createClass(
    req,
    res,
    next
) {
    const validation =
        createClassSchema.safeParse(
            req.body
        );


    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validation.error.flatten(),
            });
    }


    try {
        const classData =
            await createClassService(
                validation.data
            );


        return res
            .status(201)
            .json({
                message:
                    "Class created successfully.",

                class:
                    classData,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Updates an existing Class.
export async function updateClass(
    req,
    res,
    next
) {
    const id =
        parseId(
            req.params.id
        );


    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid class ID.",
            });
    }


    const validation =
        updateClassSchema.safeParse(
            req.body
        );


    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validation.error.flatten(),
            });
    }


    try {
        const classData =
            await updateClassService(
                id,
                validation.data
            );


        return res
            .status(200)
            .json({
                message:
                    "Class updated successfully.",

                class:
                    classData,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Archives or restores a Class.
export async function updateClassStatus(
    req,
    res,
    next
) {
    const id =
        parseId(
            req.params.id
        );


    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid class ID.",
            });
    }


    const validation =
        updateClassStatusSchema.safeParse(
            req.body
        );


    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid status.",

                errors:
                    validation.error.flatten(),
            });
    }


    try {
        const classData =
            await updateClassStatusService(
                id,
                validation.data.status
            );


        return res
            .status(200)
            .json({
                message:
                    "Class status updated.",

                class:
                    classData,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
