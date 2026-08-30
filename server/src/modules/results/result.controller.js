/**
 * Result Controller Module
 *
 * Controllers translate HTTP requests into Result service operations.
 *
 * They validate request data, call the business logic, and return
 * appropriate HTTP responses.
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


// Handles POST /api/results/generate and creates or refreshes a draft quarter result.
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
                validation.data
            );

        return res
            .status(200)
            .json({
                message:
                    "Result prepared successfully.",

                result,
            });
    } catch (error) {
        next(error);
    }
}


// Handles GET /api/results and returns generated result records.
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
                validation.data
            );

        return res
            .status(200)
            .json({
                results,
            });
    } catch (error) {
        next(error);
    }
}


// Handles GET /api/results/:id and returns one complete result snapshot.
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
        id <= 0
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid result ID.",
            });
    }

    try {
        const result =
            await getResultByIdService(
                id
            );

        return res
            .status(200)
            .json({
                result,
            });
    } catch (error) {
        next(error);
    }
}


// Handles POST /api/results/:id/publish and locks a completed checkpoint as official.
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
        id <= 0
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid result ID.",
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
                        ? "Final term result published successfully."
                        : "Quarter result published successfully.",

                result,
            });
    } catch (error) {
        next(error);
    }
}
