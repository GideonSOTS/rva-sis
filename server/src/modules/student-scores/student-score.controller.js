/**
 * Student Score Controller Module
 *
 * Controllers handle the HTTP side of Student Scores.
 *
 * Their job is to:
 * - read request data
 * - validate request data
 * - call the appropriate service
 * - return the correct HTTP response
 *
 * Academic rules are intentionally kept inside the service layer.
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


// Handles POST /api/student-scores and records one student's assessment score.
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
                validationResult.data
            );

        return res
            .status(201)
            .json({
                message:
                    "Student score recorded successfully.",

                studentScore,
            });
    } catch (error) {
        next(error);
    }
}


// Handles POST /api/student-scores/bulk for entering one assessment for many students.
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
                validationResult.data
            );

        return res
            .status(201)
            .json({
                message:
                    "Student scores recorded successfully.",

                ...result,
            });
    } catch (error) {
        next(error);
    }
}


// Handles GET /api/student-scores and returns scores using optional filters.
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
                validationResult.data
            );

        return res
            .status(200)
            .json({
                studentScores,
            });
    } catch (error) {
        next(error);
    }
}


// Handles GET /api/student-scores/:id and returns one score by its database ID.
export async function getStudentScoreById(
    req,
    res,
    next
) {
    const id =
        Number(req.params.id);

    if (
        !Number.isInteger(id) ||
        id <= 0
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
                id
            );

        return res
            .status(200)
            .json({
                studentScore,
            });
    } catch (error) {
        next(error);
    }
}


// Handles PATCH /api/student-scores/:id and changes an existing score safely.
export async function updateStudentScore(
    req,
    res,
    next
) {
    const id =
        Number(req.params.id);

    if (
        !Number.isInteger(id) ||
        id <= 0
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
                validationResult.data
            );

        return res
            .status(200)
            .json({
                message:
                    "Student score updated successfully.",

                studentScore,
            });
    } catch (error) {
        next(error);
    }
}
