import {
    createParentProfileService,
    getMyStudentsService, //parent view of their child(ren)
    getParentProfileService,
    getParentsService,
    getParentStudentsService, // admin view of a parent's child(ren)
    updateParentProfileService
} from "./parent.service.js";

import {
    createParentProfileSchema
} from "./parent.validation.js";


export async function getParentStudents(req, res, next) {
    const parentId = Number(req.params.id);

    if (!Number.isInteger(parentId) || parentId <= 0) {
        return res.status(400).json({
            message: "Invalid parent ID.",
        });
    }

    try {
        const students =
            await getParentStudentsService(parentId);

        return res.status(200).json({
            students,
        });
    } catch (error) {
        next(error);
    }
}

export async function getMyStudents(req, res, next) {
    try {
        const parentId = req.user.id;

        const students =
            await getMyStudentsService(parentId);

        return res.status(200).json({
            students,
        });
    } catch (error) {
        next(error);
    }
}

export async function createMyParentProfile(
    req,
    res,
    next
) {
    const validationResult =
        createParentProfileSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const profile =
            await createParentProfileService(
                req.user.id,
                validationResult.data
            );

        return res.status(201).json({
            message: "Parent profile created successfully.",
            profile,
        });
    } catch (error) {
        next(error);
    }
}

export async function getParents(
    req,
    res,
    next
) {
    try {
        const parents =
            await getParentsService();

        return res.status(200).json({
            parents,
        });
    } catch (error) {
        next(error);
    }
}


export async function getMyParentProfile(
    req,
    res,
    next
) {
    try {
        const profile =
            await getParentProfileService(
                req.user.id
            );

        return res.status(200).json({
            profile,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateMyParentProfile(
    req,
    res,
    next
) {
    const validationResult =
        createParentProfileSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const profile =
            await updateParentProfileService(
                req.user.id,
                validationResult.data
            );

        return res.status(200).json({
            message: "Parent profile updated successfully.",
            profile,
        });
    } catch (error) {
        next(error);
    }
}
