import {
    createSubjectService,
    getSubjectsService,
    getSubjectByIdService,
    updateSubjectService,
} from "./subject.service.js";

import {
    createSubjectSchema,
    updateSubjectSchema
} from "./subject.validation.js";

export async function createSubject(
    req,
    res,
    next
) {
    const validationResult =
        createSubjectSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const subject =
            await createSubjectService(
                validationResult.data
            );

        return res.status(201).json({
            message: "Subject created successfully.",
            subject,
        });
    } catch (error) {
        next(error);
    }
}

export async function getSubjects(
    req,
    res,
    next
) {
    try {
        const subjects =
            await getSubjectsService(
                req.query.status
            );

        return res.status(200).json({
            subjects,
        });
    } catch (error) {
        next(error);
    }
}

export async function getSubjectById(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid subject ID.",
        });
    }

    try {
        const subject =
            await getSubjectByIdService(id);

        return res.status(200).json({
            subject,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateSubject(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid subject ID.",
        });
    }

    const validationResult =
        updateSubjectSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const subject =
            await updateSubjectService(
                id,
                validationResult.data
            );

        return res.status(200).json({
            message: "Subject updated successfully.",
            subject,
        });
    } catch (error) {
        next(error);
    }
}



