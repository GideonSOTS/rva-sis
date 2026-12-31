/**
 * Result Service Module
 *
 * Contains Result calculations and backend access-control rules.
 *
 * ADMIN:
 * - may generate and view Results for every Class.
 * - may publish completed Results.
 *
 * TEACHER:
 * - may generate and view Results only for Classes assigned
 *   to them for the relevant Academic Year and Term.
 * - lists Results only from the current Academic Year and Term.
 * - cannot publish Results.
 *
 * Missing Scores are never silently treated as zero.
 * An incomplete subject remains incomplete until all expected
 * Assessment Scores have been entered.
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
    findTeacherAccessibleResults,
    findParentAccessibleResultById,
    findTeacherResultAssignment,
    publishResultById,
    saveDraftResult,
} from "./result.repository.js";

import {
    findCurrentAcademicYear,
    findCurrentTermForAcademicYear,
} from "../classes/class.repository.js";


// Rounds calculated percentages consistently to two decimal places.
function roundPercentage(
    value
) {
    return Math.round(
        value *
        100
    ) / 100;
}


// Verifies that the authenticated user may access an Enrollment's Class.
async function ensureResultEnrollmentAccess({
    user,
    enrollment,
}) {
    if (
        user.role ===
        "ADMIN"
    ) {
        return;
    }


    if (
        user.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "You are not allowed to access this Result.",
            403
        );
    }


    const assignment =
        await findTeacherResultAssignment({
            teacherId:
                user.id,

            classId:
                enrollment.classId,

            academicYearId:
                enrollment.academicYearId,

            termId:
                enrollment.termId,
        });


    if (
        !assignment
    ) {
        throw new AppError(
            "You are not assigned to this Student's Class for this Academic Year and Term.",
            403
        );
    }
}


// Resolves the current school period used by Teacher Result listings.
async function resolveCurrentResultPeriod() {
    const academicYear =
        await findCurrentAcademicYear();


    if (
        !academicYear
    ) {
        throw new AppError(
            "No current Academic Year has been configured.",
            409
        );
    }


    const term =
        await findCurrentTermForAcademicYear(
            academicYear.id
        );


    if (
        !term
    ) {
        throw new AppError(
            "No current Term has been configured.",
            409
        );
    }


    return {
        academicYearId:
            academicYear.id,

        termId:
            term.id,
    };
}


// Groups expected Assessments and recorded Scores into subject calculations.
function calculateSubjectResults(
    assessments,
    scores
) {
    const scoreMap =
        new Map(
            scores.map(
                (
                    score
                ) => [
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


        if (
            score
        ) {
            subject.scoreEarned +=
                score.score;

            subject.recordedAssessments +=
                1;
        }
    }


    return Array.from(
        subjects.values()
    ).map(
        (
            subject
        ) => {
            const missingAssessmentCount =
                subject.expectedAssessments -
                subject.recordedAssessments;


            const isComplete =
                missingAssessmentCount ===
                0;


            if (
                !isComplete
            ) {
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


// Generates or refreshes one Student's cumulative DRAFT Result.
export async function generateResultService(
    {
        enrollmentId,
        quarter,
    },
    user
) {
    const enrollment =
        await findResultEnrollmentById(
            enrollmentId
        );


    if (
        !enrollment
    ) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }


    await ensureResultEnrollmentAccess({
        user,
        enrollment,
    });


    if (
        enrollment.status !==
        "ACTIVE"
    ) {
        throw new AppError(
            "Results cannot be generated for an inactive Enrollment.",
            400
        );
    }


    const existingResult =
        await findResultByEnrollmentAndQuarter(
            enrollmentId,
            quarter
        );


    if (
        existingResult?.status ===
        "PUBLISHED"
    ) {
        throw new AppError(
            "This Result has already been published and can no longer be regenerated.",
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
            "No Assessments are available for this reporting period.",
            400
        );
    }


    const assessmentIds =
        assessments.map(
            (
                assessment
            ) =>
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
            (
                subject
            ) =>
                subject.isComplete
        );


    const completeSubjects =
        subjectResults.filter(
            (
                subject
            ) =>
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


    if (
        isComplete
    ) {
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
                (
                    subject
                ) =>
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


// Returns generated Results using role-aware access restrictions.
// Returns generated Results using role-aware access restrictions.
export async function getResultsService(
    filters,
    user
) {
    if (
        user.role ===
        "ADMIN"
    ) {
        return findResults(
            filters
        );
    }


    if (
        user.role ===
        "PARENT"
    ) {
        return findParentAccessibleResultById({
            parentId:
                user.id,

            studentId:
                filters.studentId,

            termId:
                filters.termId,

            classId:
                filters.classId,

            quarter:
                filters.quarter,
        });
    }


    if (
        user.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "You are not allowed to view Results.",
            403
        );
    }


    const {
        academicYearId,
        termId,
    } =
        await resolveCurrentResultPeriod();


    if (
        filters.termId &&
        filters.termId !==
        termId
    ) {
        throw new AppError(
            "Teachers can only access Results for the current Term.",
            403
        );
    }


    return findTeacherAccessibleResults({
        ...filters,

        teacherId:
            user.id,

        academicYearId,

        termId,
    });
}


// Returns one generated Result after enforcing Teacher Class access.
// Returns one generated Result using role-aware access restrictions.
export async function getResultByIdService(
    id,
    user
) {
    if (
        user.role ===
        "PARENT"
    ) {
        const result =
            await findParentAccessibleResultById({
                resultId:
                    id,

                parentId:
                    user.id,
            });


        if (
            !result
        ) {
            throw new AppError(
                "Result not found.",
                404
            );
        }


        return result;
    }


    const result =
        await findResultById(
            id
        );


    if (
        !result
    ) {
        throw new AppError(
            "Result not found.",
            404
        );
    }


    await ensureResultEnrollmentAccess({
        user,

        enrollment:
            result.enrollment,
    });


    return result;
}


// Publishes a complete Result while enforcing quarter progression.
// This service remains Admin-only through result.routes.js.
export async function publishResultService(
    id
) {
    const result =
        await findResultById(
            id
        );


    if (
        !result
    ) {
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
            "This Result is already published.",
            409
        );
    }


    if (
        !result.isComplete
    ) {
        throw new AppError(
            "This Result is incomplete. Enter all expected Assessment Scores before publishing.",
            400
        );
    }


    const previousQuarter =
        getPreviousQuarter(
            result.quarter
        );


    if (
        previousQuarter
    ) {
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
                `The ${previousQuarter.toLowerCase()} quarter Result must be published first.`,
                400
            );
        }
    }


    return publishResultById(
        id
    );
}
