/**
 * Student Score Service Module
 *
 * This module contains the academic rules governing score entry.
 *
 * Before a score is stored, this service verifies:
 *
 * 1. The assessment exists.
 * 2. The enrollment exists.
 * 3. The assessment is active.
 * 4. The student's enrollment is active.
 * 5. The student belongs to the correct class.
 * 6. The student belongs to the correct term.
 * 7. The academic year matches.
 * 8. The score does not exceed the assessment's maxScore.
 * 9. A duplicate score does not already exist.
 *
 * This is the main protection against incorrect academic records.
 */

import {
    AppError,
} from "../../utils/AppError.js";

import {
    findAssessmentById,
} from "../assessments/assessment.repository.js";

import {
    findEnrollmentById,
    findEnrollmentsByIds,
} from "../enrollments/enrollment.repository.js";

import {
    createManyStudentScores,
    createStudentScore,
    findStudentScoreByAssessmentAndEnrollment,
    findStudentScoreById,
    findStudentScores,
    findStudentScoresByAssessmentAndEnrollmentIds,
    updateStudentScore,
} from "./student-score.repository.js";


// Checks whether a score belongs to the correct academic context.
function validateScoreContext(
    assessment,
    enrollment,
    score
) {
    if (
        assessment.status !==
        "ACTIVE"
    ) {
        throw new AppError(
            "Scores cannot be entered for an inactive or archived assessment.",
            400
        );
    }

    if (
        enrollment.status !==
        "ACTIVE"
    ) {
        throw new AppError(
            "Scores cannot be entered for an inactive enrollment.",
            400
        );
    }

    if (
        assessment.classId !==
        enrollment.classId
    ) {
        throw new AppError(
            "The enrollment does not belong to the class assigned to this assessment.",
            400
        );
    }

    if (
        assessment.termId !==
        enrollment.termId
    ) {
        throw new AppError(
            "The enrollment does not belong to the term assigned to this assessment.",
            400
        );
    }

    if (
        assessment.term
            .academicYearId !==
        enrollment.academicYearId
    ) {
        throw new AppError(
            "The enrollment academic year does not match the assessment academic year.",
            400
        );
    }

    if (
        score >
        assessment.maxScore
    ) {
        throw new AppError(
            `Score cannot exceed the assessment maximum of ${assessment.maxScore}.`,
            400
        );
    }
}


// Creates one score after validating the assessment, enrollment, score range, and duplicates.
export async function createStudentScoreService(
    data
) {
    const assessment =
        await findAssessmentById(
            data.assessmentId
        );

    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }

    const enrollment =
        await findEnrollmentById(
            data.enrollmentId
        );

    if (!enrollment) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }

    validateScoreContext(
        assessment,
        enrollment,
        data.score
    );

    const existingScore =
        await findStudentScoreByAssessmentAndEnrollment(
            data.assessmentId,
            data.enrollmentId
        );

    if (existingScore) {
        throw new AppError(
            "A score has already been recorded for this student and assessment.",
            409
        );
    }

    return createStudentScore({
        assessmentId:
            data.assessmentId,

        enrollmentId:
            data.enrollmentId,

        score:
            data.score,
    });
}


// Creates scores for several students after validating the entire batch first.
export async function createBulkStudentScoresService(
    data
) {
    const assessment =
        await findAssessmentById(
            data.assessmentId
        );

    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }

    const enrollmentIds =
        data.records.map(
            (record) =>
                record.enrollmentId
        );

    const enrollments =
        await findEnrollmentsByIds(
            enrollmentIds
        );

    if (
        enrollments.length !==
        enrollmentIds.length
    ) {
        throw new AppError(
            "One or more enrollments were not found.",
            404
        );
    }

    const enrollmentMap =
        new Map(
            enrollments.map(
                (enrollment) => [
                    enrollment.id,
                    enrollment,
                ]
            )
        );

    for (
        const record
        of data.records
    ) {
        const enrollment =
            enrollmentMap.get(
                record.enrollmentId
            );

        validateScoreContext(
            assessment,
            enrollment,
            record.score
        );
    }

    const existingScores =
        await findStudentScoresByAssessmentAndEnrollmentIds(
            data.assessmentId,
            enrollmentIds
        );

    if (
        existingScores.length > 0
    ) {
        throw new AppError(
            "One or more students already have a score for this assessment.",
            409
        );
    }

    const records =
        data.records.map(
            (record) => ({
                assessmentId:
                    data.assessmentId,

                enrollmentId:
                    record.enrollmentId,

                score:
                    record.score,
            })
        );

    await createManyStudentScores(
        records
    );

    const studentScores =
        await findStudentScoresByAssessmentAndEnrollmentIds(
            data.assessmentId,
            enrollmentIds
        );

    return {
        count:
            studentScores.length,

        studentScores,
    };
}


// Returns score records matching query filters supplied by the API.
export async function getStudentScoresService(
    filters
) {
    return findStudentScores(
        filters
    );
}


// Retrieves one score record and returns a clean 404 when it does not exist.
export async function getStudentScoreByIdService(
    id
) {
    const studentScore =
        await findStudentScoreById(
            id
        );

    if (!studentScore) {
        throw new AppError(
            "Student score not found.",
            404
        );
    }

    return studentScore;
}


// Updates an existing score while rechecking its maximum score and academic context.
export async function updateStudentScoreService(
    id,
    data
) {
    const studentScore =
        await findStudentScoreById(
            id
        );

    if (!studentScore) {
        throw new AppError(
            "Student score not found.",
            404
        );
    }

    validateScoreContext(
        studentScore.assessment,
        studentScore.enrollment,
        data.score
    );

    return updateStudentScore(
        id,
        {
            score:
                data.score,
        }
    );
}
