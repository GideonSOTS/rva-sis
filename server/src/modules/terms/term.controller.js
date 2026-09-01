/**
 * Term Controller Module
 *
 * This module handles HTTP requests for school Terms.
 *
 * Controllers validate incoming data, call the Term service,
 * and translate the result into an HTTP response.
 *
 * Academic business rules remain inside term.service.js.
 */

import {
    createTermService,
    getTermByIdService,
    getTermsService,
    setCurrentTermService,
    updateTermService,
    updateTermStatusService,
} from "./term.service.js";

import {
    createTermSchema,
    getTermsSchema,
    updateTermSchema,
    updateTermStatusSchema,
} from "./term.validation.js";


// Converts and validates an HTTP route parameter representing a Term ID.
function parseTermId(
    value
) {
    const id =
        Number(value);

    if (
        !Number.isInteger(id) ||
        id <= 0
    ) {
        return null;
    }

    return id;
}


// Handles GET /api/terms and returns Terms matching optional filters.
export async function getTerms(
    req,
    res,
    next
) {
    const validation =
        getTermsSchema
            .safeParse(
                req.query
            );

    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid query parameters.",

                errors:
                    validation.error.flatten(),
            });
    }

    try {
        const terms =
            await getTermsService(
                validation.data
            );

        return res
            .status(200)
            .json({
                terms,
            });
    } catch (error) {
        next(error);
    }
}


// Handles GET /api/terms/:id and returns one Term.
export async function getTermById(
    req,
    res,
    next
) {
    const id =
        parseTermId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid Term ID.",
            });
    }

    try {
        const term =
            await getTermByIdService(
                id
            );

        return res
            .status(200)
            .json({
                term,
            });
    } catch (error) {
        next(error);
    }
}


// Handles POST /api/terms and creates one Term.
export async function createTerm(
    req,
    res,
    next
) {
    const validation =
        createTermSchema
            .safeParse(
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
        const term =
            await createTermService(
                validation.data
            );

        return res
            .status(201)
            .json({
                message:
                    "Term created successfully.",

                term,
            });
    } catch (error) {
        next(error);
    }
}


// Handles PATCH /api/terms/:id and edits a Term's name or dates.
export async function updateTerm(
    req,
    res,
    next
) {
    const id =
        parseTermId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid Term ID.",
            });
    }

    const validation =
        updateTermSchema
            .safeParse(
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
        const term =
            await updateTermService(
                id,
                validation.data
            );

        return res
            .status(200)
            .json({
                message:
                    "Term updated successfully.",

                term,
            });
    } catch (error) {
        next(error);
    }
}


// Handles PATCH /api/terms/:id/current and makes one Term current.
export async function setCurrentTerm(
    req,
    res,
    next
) {
    const id =
        parseTermId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid Term ID.",
            });
    }

    try {
        const term =
            await setCurrentTermService(
                id
            );

        return res
            .status(200)
            .json({
                message:
                    `${term.name} is now the current Term.`,

                term,
            });
    } catch (error) {
        next(error);
    }
}


// Handles PATCH /api/terms/:id/status and archives or restores one Term.
export async function updateTermStatus(
    req,
    res,
    next
) {
    const id =
        parseTermId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid Term ID.",
            });
    }

    const validation =
        updateTermStatusSchema
            .safeParse(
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
        const term =
            await updateTermStatusService(
                id,
                validation.data.status
            );

        return res
            .status(200)
            .json({
                message:
                    validation.data.status ===
                    "ARCHIVED"
                        ? "Term archived successfully."
                        : "Term restored successfully.",

                term,
            });
    } catch (error) {
        next(error);
    }
}
