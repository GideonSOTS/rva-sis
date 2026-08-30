import { AppError } from "../../utils/AppError.js";

import {
    archiveAssessment,
    createAssessment,
    findAssessmentByDefinition,
    findAssessmentById,
    findAssessments,
    findClassById,
    findClassSubject,
    findSubjectById,
    findTermById,
    updateAssessment,
} from "./assessment.repository.js";

export async function createAssessmentService(data) {
    const existingClass =
        await findClassById(data.classId);

    if (!existingClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }

    const existingSubject =
        await findSubjectById(data.subjectId);

    if (!existingSubject) {
        throw new AppError(
            "Subject not found.",
            404
        );
    }

    const existingTerm =
        await findTermById(data.termId);

    if (!existingTerm) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    const classSubject =
        await findClassSubject(
            data.classId,
            data.subjectId
        );

    if (!classSubject) {
        throw new AppError(
            "This subject is not assigned to the specified class.",
            400
        );
    }

    const duplicateAssessment =
        await findAssessmentByDefinition({
            classId: data.classId,
            subjectId: data.subjectId,
            termId: data.termId,
            name: data.name,
        });

    if (duplicateAssessment) {
        throw new AppError(
            "An assessment with this name already exists for the specified class, subject, and term.",
            409
        );
    }

    return createAssessment({
       classId:
        data.classId,

    subjectId:
        data.subjectId,

    termId:
        data.termId,

    name:
        data.name,

    type:
        data.type,

    quarter:
        data.quarter,

    maxScore:
        data.maxScore,

    status:
        data.status ??
        "ACTIVE",

    });
}

export async function getAssessmentsService(
    filters
) {
    return findAssessments(filters);
}

export async function getAssessmentByIdService(
    id
) {
    const assessment =
        await findAssessmentById(id);

    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }

    return assessment;
}

export async function updateAssessmentService(
    id,
    data
) {
    const assessment =
        await findAssessmentById(id);

    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }

    return updateAssessment(id, data);
}

export async function archiveAssessmentService(
    id
) {
    const assessment =
        await findAssessmentById(id);

    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }

    if (assessment.status === "ARCHIVED") {
        throw new AppError(
            "Assessment is already archived.",
            409
        );
    }

    return archiveAssessment(id);
}
