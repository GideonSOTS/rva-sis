/**
 * Assessment Controller Module
 *
 * Handles Assessment HTTP requests.
 *
 * The authenticated User is passed to every Assessment service
 * operation so Teacher-Class authorization can be enforced
 * consistently for reads and writes.
 */

import {
    archiveAssessmentService,
    createAssessmentService,
    getAssessmentByIdService,
    getAssessmentsService,
    updateAssessmentService,
} from "./assessment.service.js";

import {
    createAssessmentSchema,
    getAssessmentsSchema,
    updateAssessmentSchema,
} from "./assessment.validation.js";


// Creates an Assessment after role and Class-assignment validation.
export async function createAssessment(
    req,
    res,
    next
) {
    const validationResult =
        createAssessmentSchema.safeParse(
            req.body
        );


    if (!validationResult.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult.error.flatten(),
            });
    }


    try {
        const assessment =
            await createAssessmentService({
                user:
                    req.user,

                data:
                    validationResult.data,
            });


        return res
            .status(201)
            .json({
                message:
                    "Assessment created successfully.",

                assessment,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Returns Assessments visible to the authenticated User.
export async function getAssessments(
    req,
    res,
    next
) {
    const validationResult =
        getAssessmentsSchema.safeParse(
            req.query
        );


    if (!validationResult.success) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid query parameters.",

                errors:
                    validationResult.error.flatten(),
            });
    }


    try {
        const assessments =
            await getAssessmentsService({
                user:
                    req.user,

                filters:
                    validationResult.data,
            });


        return res
            .status(200)
            .json({
                assessments,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Returns one Assessment after permission checks.
export async function getAssessmentById(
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
                    "Invalid assessment ID.",
            });
    }


    try {
        const assessment =
            await getAssessmentByIdService({
                id,

                user:
                    req.user,
            });


        return res
            .status(200)
            .json({
                assessment,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Updates an Assessment after Teacher-Class permission checks.
export async function updateAssessment(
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
                    "Invalid assessment ID.",
            });
    }


    const validationResult =
        updateAssessmentSchema.safeParse(
            req.body
        );


    if (!validationResult.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult.error.flatten(),
            });
    }


    try {
        const assessment =
            await updateAssessmentService({
                id,

                user:
                    req.user,

                data:
                    validationResult.data,
            });


        return res
            .status(200)
            .json({
                message:
                    "Assessment updated successfully.",

                assessment,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Archives an Assessment after Teacher-Class permission checks.
export async function deleteAssessment(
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
                    "Invalid assessment ID.",
            });
    }


    try {
        const assessment =
            await archiveAssessmentService({
                id,

                user:
                    req.user,
            });


        return res
            .status(200)
            .json({
                message:
                    "Assessment archived successfully.",

                assessment,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
