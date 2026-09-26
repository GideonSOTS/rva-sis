/**
 * Result Controller Module
 *
 * Translates authenticated HTTP requests into Result service operations.
 *
 * The authenticated req.user object is deliberately passed into
 * Teacher-accessible Result services so authorization is enforced
 * by the backend rather than relying on frontend visibility.
 */

import {
    generateResultService,
    getResultByIdService,
    getResultsService,
    publishResultService,
} from "./result.service.js";

import {
    generateResultSchema,
    getResultsQuerySchema,
} from "./result.validation.js";


// Handles POST /api/results/generate and prepares a cumulative draft Result.
export async function generateResult(
    req,
    res,
    next
) {
    const validation =
        generateResultSchema
            .safeParse(
                req.body
            );


    if (
        !validation.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validation
                        .error
                        .flatten(),
            });
    }


    try {
        const result =
            await generateResultService(
                validation.data,
                req.user
            );


        return res
            .status(200)
            .json({
                message:
                    "Result prepared successfully.",

                result,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Handles GET /api/results and returns role-restricted Result records.
export async function getResults(
    req,
    res,
    next
) {
    const validation =
        getResultsQuerySchema
            .safeParse(
                req.query
            );


    if (
        !validation.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid query parameters.",

                errors:
                    validation
                        .error
                        .flatten(),
            });
    }


    try {
        const results =
            await getResultsService(
                validation.data,
                req.user
            );


        return res
            .status(200)
            .json({
                results,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Handles GET /api/results/:id and enforces access to the Result's Class.
export async function getResultById(
    req,
    res,
    next
) {
    const id =
        Number(
            req.params.id
        );


    if (
        !Number.isInteger(
            id
        ) ||
        id <=
        0
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid Result ID.",
            });
    }


    try {
        const result =
            await getResultByIdService(
                id,
                req.user
            );


        return res
            .status(200)
            .json({
                result,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Handles POST /api/results/:id/publish and publishes an official Result.
// The route itself restricts this operation to ADMIN.
export async function publishResult(
    req,
    res,
    next
) {
    const id =
        Number(
            req.params.id
        );


    if (
        !Number.isInteger(
            id
        ) ||
        id <=
        0
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid Result ID.",
            });
    }


    try {
        const result =
            await publishResultService(
                id
            );


        return res
            .status(200)
            .json({
                message:
                    result.quarter ===
                    "FOURTH"
                        ? "Final Term Result published successfully."
                        : "Quarter Result published successfully.",

                result,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
