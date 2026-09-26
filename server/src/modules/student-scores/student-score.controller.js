/**
 * Student Score Controller Module
 *
 * Handles Student Score HTTP requests.
 *
 * The authenticated req.user is passed into every Score service
 * that Teachers can access.
 *
 * This ensures authorization happens on the server rather than
 * depending on frontend visibility.
 */

import {
    createBulkStudentScoresService,
    createStudentScoreService,
    getStudentScoreByIdService,
    getStudentScoresService,
    updateStudentScoreService,
} from "./student-score.service.js";

import {
    createBulkStudentScoresSchema,
    createStudentScoreSchema,
    getStudentScoresSchema,
    updateStudentScoreSchema,
} from "./student-score.validation.js";


// Handles POST /api/student-scores.
export async function createStudentScore(
    req,
    res,
    next
) {
    const validationResult =
        createStudentScoreSchema.safeParse(
            req.body
        );

    if (
        !validationResult.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult
                        .error
                        .flatten(),
            });
    }

    try {
        const studentScore =
            await createStudentScoreService(
                validationResult.data,
                req.user
            );

        return res
            .status(201)
            .json({
                message:
                    "Student score recorded successfully.",

                studentScore,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Handles POST /api/student-scores/bulk.
export async function createBulkStudentScores(
    req,
    res,
    next
) {
    const validationResult =
        createBulkStudentScoresSchema.safeParse(
            req.body
        );

    if (
        !validationResult.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult
                        .error
                        .flatten(),
            });
    }

    try {
        const result =
            await createBulkStudentScoresService(
                validationResult.data,
                req.user
            );

        return res
            .status(201)
            .json({
                message:
                    "Student scores recorded successfully.",

                ...result,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Handles GET /api/student-scores.
export async function getStudentScores(
    req,
    res,
    next
) {
    const validationResult =
        getStudentScoresSchema.safeParse(
            req.query
        );

    if (
        !validationResult.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid query parameters.",

                errors:
                    validationResult
                        .error
                        .flatten(),
            });
    }

    try {
        const studentScores =
            await getStudentScoresService(
                validationResult.data,
                req.user
            );

        return res
            .status(200)
            .json({
                studentScores,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Handles GET /api/student-scores/:id.
export async function getStudentScoreById(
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
                    "Invalid student score ID.",
            });
    }

    try {
        const studentScore =
            await getStudentScoreByIdService(
                id,
                req.user
            );

        return res
            .status(200)
            .json({
                studentScore,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Handles PATCH /api/student-scores/:id.
export async function updateStudentScore(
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
                    "Invalid student score ID.",
            });
    }

    const validationResult =
        updateStudentScoreSchema.safeParse(
            req.body
        );

    if (
        !validationResult.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult
                        .error
                        .flatten(),
            });
    }

    try {
        const studentScore =
            await updateStudentScoreService(
                id,
                validationResult.data,
                req.user
            );

        return res
            .status(200)
            .json({
                message:
                    "Student score updated successfully.",

                studentScore,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
