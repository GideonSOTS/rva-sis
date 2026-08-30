/**
 * Result Service Module
 *
 * This module contains the main academic calculation rules.
 *
 * Result progression:
 *
 * FIRST  → Quarter 1 only
 * SECOND → Quarter 1 + Quarter 2
 * THIRD  → Quarter 1 + Quarter 2 + Quarter 3
 * FOURTH → Quarter 1 + Quarter 2 + Quarter 3 + Quarter 4
 *
 * FOURTH is therefore the final cumulative term result.
 *
 * Important rule:
 * Missing scores are NOT treated as zero.
 *
 * If an expected assessment has no recorded score, the affected
 * subject and overall result remain incomplete and cannot be published.
 */

import {
    AppError,
} from "../../utils/AppError.js";

import {
    gradePercentage,
} from "./grading.service.js";

import {
    getIncludedQuarters,
    getPreviousQuarter,
} from "./result-quarter.js";

import {
    findExpectedAssessments,
    findResultByEnrollmentAndQuarter,
    findResultById,
    findResultEnrollmentById,
    findResults,
    findScoresForResult,
    publishResultById,
    saveDraftResult,
} from "./result.repository.js";


// Rounds calculated percentages consistently to two decimal places.
function roundPercentage(
    value
) {
    return Math.round(
        value * 100
    ) / 100;
}


// Groups expected assessments and recorded scores into subject-level calculations.
function calculateSubjectResults(
    assessments,
    scores
) {
    const scoreMap =
        new Map(
            scores.map(
                (score) => [
                    score.assessmentId,
                    score,
                ]
            )
        );

    const subjects =
        new Map();

    for (
        const assessment
        of assessments
    ) {
        if (
            !subjects.has(
                assessment.subjectId
            )
        ) {
            subjects.set(
                assessment.subjectId,
                {
                    subjectId:
                        assessment.subjectId,

                    scoreEarned:
                        0,

                    maxScore:
                        0,

                    expectedAssessments:
                        0,

                    recordedAssessments:
                        0,
                }
            );
        }

        const subject =
            subjects.get(
                assessment.subjectId
            );

        subject.maxScore +=
            assessment.maxScore;

        subject.expectedAssessments +=
            1;

        const score =
            scoreMap.get(
                assessment.id
            );

        if (score) {
            subject.scoreEarned +=
                score.score;

            subject.recordedAssessments +=
                1;
        }
    }

    return Array.from(
        subjects.values()
    ).map(
        (subject) => {
            const missingAssessmentCount =
                subject.expectedAssessments -
                subject.recordedAssessments;

            const isComplete =
                missingAssessmentCount ===
                0;

            if (!isComplete) {
                return {
                    subjectId:
                        subject.subjectId,

                    scoreEarned:
                        roundPercentage(
                            subject.scoreEarned
                        ),

                    maxScore:
                        roundPercentage(
                            subject.maxScore
                        ),

                    percentage:
                        null,

                    grade:
                        null,

                    remark:
                        null,

                    isComplete:
                        false,

                    missingAssessmentCount,
                };
            }

            const percentage =
                roundPercentage(
                    (
                        subject.scoreEarned /
                        subject.maxScore
                    ) *
                        100
                );

            const {
                grade,
                remark,
            } =
                gradePercentage(
                    percentage
                );

            return {
                subjectId:
                    subject.subjectId,

                scoreEarned:
                    roundPercentage(
                        subject.scoreEarned
                    ),

                maxScore:
                    roundPercentage(
                        subject.maxScore
                    ),

                percentage,
                grade,
                remark,

                isComplete:
                    true,

                missingAssessmentCount:
                    0,
            };
        }
    );
}


// Generates or refreshes one student's cumulative DRAFT result.
export async function generateResultService({
    enrollmentId,
    quarter,
}) {
    const enrollment =
        await findResultEnrollmentById(
            enrollmentId
        );

    if (!enrollment) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }

    if (
        enrollment.status !==
        "ACTIVE"
    ) {
        throw new AppError(
            "Results cannot be generated for an inactive enrollment.",
            400
        );
    }

    const existingResult =
        await findResultByEnrollmentAndQuarter(
            enrollmentId,
            quarter
        );

    if (
        existingResult
            ?.status ===
        "PUBLISHED"
    ) {
        throw new AppError(
            "This result has already been published and can no longer be regenerated.",
            409
        );
    }

    const quarters =
        getIncludedQuarters(
            quarter
        );

    const assessments =
        await findExpectedAssessments({
            classId:
                enrollment.classId,

            termId:
                enrollment.termId,

            quarters,
        });

    if (
        assessments.length ===
        0
    ) {
        throw new AppError(
            "No assessments are available for this reporting period.",
            400
        );
    }

    const assessmentIds =
        assessments.map(
            (assessment) =>
                assessment.id
        );

    const scores =
        await findScoresForResult({
            enrollmentId,

            assessmentIds,
        });

    const subjectResults =
        calculateSubjectResults(
            assessments,
            scores
        );

    const isComplete =
        subjectResults.every(
            (subject) =>
                subject.isComplete
        );

    const completeSubjects =
        subjectResults.filter(
            (subject) =>
                subject.isComplete
        );

    let overallAverage =
        null;

    let overallGrade =
        null;

    let passedSubjects =
        0;

    let failedSubjects =
        0;

    if (isComplete) {
        overallAverage =
            roundPercentage(
                completeSubjects.reduce(
                    (
                        total,
                        subject
                    ) =>
                        total +
                        subject.percentage,
                    0
                ) /
                    completeSubjects.length
            );

        overallGrade =
            gradePercentage(
                overallAverage
            ).grade;

        passedSubjects =
            completeSubjects.filter(
                (subject) =>
                    subject.percentage >=
                    40
            ).length;

        failedSubjects =
            completeSubjects.length -
            passedSubjects;
    }

    return saveDraftResult({
        enrollmentId,
        quarter,
        isComplete,
        overallAverage,
        overallGrade,

        totalSubjects:
            subjectResults.length,

        passedSubjects,
        failedSubjects,

        subjectResults,
    });
}


// Returns generated result records using optional filters.
export async function getResultsService(
    filters
) {
    return findResults(
        filters
    );
}


// Returns one generated result or a clean 404 response.
export async function getResultByIdService(
    id
) {
    const result =
        await findResultById(
            id
        );

    if (!result) {
        throw new AppError(
            "Result not found.",
            404
        );
    }

    return result;
}


// Publishes a complete result while enforcing quarter-by-quarter progression.
export async function publishResultService(
    id
) {
    const result =
        await findResultById(
            id
        );

    if (!result) {
        throw new AppError(
            "Result not found.",
            404
        );
    }

    if (
        result.status ===
        "PUBLISHED"
    ) {
        throw new AppError(
            "This result is already published.",
            409
        );
    }

    if (
        !result.isComplete
    ) {
        throw new AppError(
            "This result is incomplete. Enter all expected assessment scores before publishing.",
            400
        );
    }

    const previousQuarter =
        getPreviousQuarter(
            result.quarter
        );

    if (previousQuarter) {
        const previousResult =
            await findResultByEnrollmentAndQuarter(
                result.enrollmentId,
                previousQuarter
            );

        if (
            !previousResult ||
            previousResult.status !==
                "PUBLISHED"
        ) {
            throw new AppError(
                `The ${previousQuarter.toLowerCase()} quarter result must be published first.`,
                400
            );
        }
    }

    return publishResultById(
        id
    );
}
