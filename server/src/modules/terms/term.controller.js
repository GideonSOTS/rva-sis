import {
    getTermsService,
    getTermByIdService,
    createTermService,
    updateTermService,
    setCurrentTermService
} from "./term.service.js";

import {
    createTermSchema,
    getTermsSchema,
    updateTermSchema
} from "./term.validation.js";


export async function getTerms(
    req,
    res,
    next
) {
    const validationResult =
        getTermsSchema.safeParse(
            req.query
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid query parameters.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const terms =
            await getTermsService(
                validationResult.data
            );

        return res.status(200).json({
            terms,
        });
    } catch (error) {
        next(error);
    }
}

export async function getTermById(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid term ID.",
        });
    }

    try {
        const term =
            await getTermByIdService(id);

        return res.status(200).json({
            term,
        });
    } catch (error) {
        next(error);
    }
}

export async function createTerm(
    req,
    res,
    next
) {
    const validationResult =
        createTermSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const term =
            await createTermService(
                validationResult.data
            );

        return res.status(201).json({
            message: "Term created successfully.",
            term,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateTerm(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid term ID.",
        });
    }

    const validationResult =
        updateTermSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const term =
            await updateTermService(
                id,
                validationResult.data
            );

        return res.status(200).json({
            message: "Term updated successfully.",
            term,
        });
    } catch (error) {
        next(error);
    }
}

export async function setCurrentTerm(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid term ID.",
        });
    }

    try {
        const term =
            await setCurrentTermService(id);

        return res.status(200).json({
            message: "Term set as current.",
            term,
        });
    } catch (error) {
        next(error);
    }
}
