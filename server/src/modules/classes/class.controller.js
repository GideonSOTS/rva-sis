import {
    createClassService,
    getClassesService,
    getClassByIdService,
    updateClassService
} from "./class.service.js";

import {
    createClassSchema,
    getClassesSchema,
    updateClassSchema
} from "./class.validation.js";

export async function createClass(
    req,
    res,
    next
) {
    const validationResult =
        createClassSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const schoolClass =
            await createClassService(
                validationResult.data
            );

        return res.status(201).json({
            message: "Class created successfully.",
            class: schoolClass,
        });
    } catch (error) {
        next(error);
    }
}

export async function getClasses(
    req,
    res,
    next
) {
    try {
        const classes =
            await getClassesService(
                req.query.status
            );

        return res.status(200).json({
            classes,
        });
    } catch (error) {
        next(error);
    }
}

export async function getClassById(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid class ID.",
        });
    }

    try {
        const schoolClass =
            await getClassByIdService(id);

        return res.status(200).json({
            class: schoolClass,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateClass(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid class ID.",
        });
    }

    const validationResult =
        updateClassSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const schoolClass =
            await updateClassService(
                id,
                validationResult.data
            );

        return res.status(200).json({
            message: "Class updated successfully.",
            class: schoolClass,
        });
    } catch (error) {
        next(error);
    }
}
