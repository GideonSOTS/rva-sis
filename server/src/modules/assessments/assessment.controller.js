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
        return res.status(400).json({
            message: "Validation failed.",
            errors:
                validationResult.error.flatten(),
        });
    }

    try {
        const assessment =
            await createAssessmentService(
                validationResult.data
            );

        return res.status(201).json({
            message:
                "Assessment created successfully.",
            assessment,
        });
    } catch (error) {
        next(error);
    }
}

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
        return res.status(400).json({
            message:
                "Invalid query parameters.",
            errors:
                validationResult.error.flatten(),
        });
    }

    try {
        const assessments =
            await getAssessmentsService(
                validationResult.data
            );

        return res.status(200).json({
            assessments,
        });
    } catch (error) {
        next(error);
    }
}

export async function getAssessmentById(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message:
                "Invalid assessment ID.",
        });
    }

    try {
        const assessment =
            await getAssessmentByIdService(id);

        return res.status(200).json({
            assessment,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateAssessment(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message:
                "Invalid assessment ID.",
        });
    }

    const validationResult =
        updateAssessmentSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors:
                validationResult.error.flatten(),
        });
    }

    try {
        const assessment =
            await updateAssessmentService(
                id,
                validationResult.data
            );

        return res.status(200).json({
            message:
                "Assessment updated successfully.",
            assessment,
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteAssessment(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message:
                "Invalid assessment ID.",
        });
    }

    try {
        const assessment =
            await archiveAssessmentService(id);

        return res.status(200).json({
            message:
                "Assessment archived successfully.",
            assessment,
        });
    } catch (error) {
        next(error);
    }
}
