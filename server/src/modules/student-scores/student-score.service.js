/**
 * Student Score Service Module
 *
 * Enforces academic correctness and role-based Score access.
 *
 * ADMIN:
 * - may view, create and edit Scores across all Classes.
 *
 * TEACHER:
 * - may view, create and edit Scores only for Classes assigned
 *   to them for the relevant Academic Year and Term.
 * - may be assigned to multiple Classes.
 *
 * All Teacher restrictions are enforced on the backend.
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
    findCurrentAcademicYear,
    findCurrentTermForAcademicYear,
} from "../classes/class.repository.js";

import {
    createManyStudentScores,
    createStudentScore,
    findStudentScoreByAssessmentAndEnrollment,
    findStudentScoreById,
    findStudentScores,
    findStudentScoresByAssessmentAndEnrollmentIds,
    findTeacherAccessibleStudentScores,
    updateStudentScore,
} from "./student-score.repository.js";

import prisma from "../../lib/prisma.js";


// Checks academic consistency before a Score is stored.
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
        assessment.term.academicYearId !==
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


// Checks whether a Teacher is assigned to the requested Class
// for the exact Academic Year and Term.
async function ensureTeacherClassAccess({
    user,
    classId,
    academicYearId,
    termId,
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
            "You are not allowed to manage Student Scores.",
            403
        );
    }

    const assignment =
        await prisma.teacherClassAssignment.findFirst({
            where: {
                teacherId:
                    user.id,

                classId,

                academicYearId,

                termId,
            },

            select: {
                id:
                    true,
            },
        });

    if (
        !assignment
    ) {
        throw new AppError(
            "You are not assigned to this Class for this Academic Year and Term.",
            403
        );
    }
}


// Verifies Teacher access through an Assessment.
async function ensureAssessmentAccess(
    user,
    assessment
) {
    await ensureTeacherClassAccess({
        user,

        classId:
            assessment.classId,

        academicYearId:
            assessment.term.academicYearId,

        termId:
            assessment.termId,
    });
}


// Resolves the current Academic Year and Term for Teacher list queries.
async function resolveCurrentPeriod() {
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


// Creates one Student Score.
export async function createStudentScoreService(
    data,
    user
) {
    const assessment =
        await findAssessmentById(
            data.assessmentId
        );

    if (
        !assessment
    ) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }

    // Security check happens before Score creation.
    await ensureAssessmentAccess(
        user,
        assessment
    );

    const enrollment =
        await findEnrollmentById(
            data.enrollmentId
        );

    if (
        !enrollment
    ) {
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

    if (
        existingScore
    ) {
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


// Creates Scores for multiple Students.
// The entire batch is rejected if any Student or Assessment
// falls outside the Teacher's authorized Class context.
export async function createBulkStudentScoresService(
    data,
    user
) {
    const assessment =
        await findAssessmentById(
            data.assessmentId
        );

    if (
        !assessment
    ) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }

    await ensureAssessmentAccess(
        user,
        assessment
    );

    const enrollmentIds =
        data.records.map(
            (
                record
            ) =>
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
                (
                    enrollment
                ) => [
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
        existingScores.length >
        0
    ) {
        throw new AppError(
            "One or more students already have a score for this assessment.",
            409
        );
    }

    const records =
        data.records.map(
            (
                record
            ) => ({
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


// Returns Student Scores using role-aware restrictions.
export async function getStudentScoresService(
    filters,
    user
) {
    if (
        user.role ===
        "ADMIN"
    ) {
        return findStudentScores(
            filters
        );
    }

    if (
        user.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "You are not allowed to view Student Scores.",
            403
        );
    }

    const {
        academicYearId,
        termId,
    } =
        await resolveCurrentPeriod();

    if (
        filters.termId &&
        filters.termId !==
        termId
    ) {
        throw new AppError(
            "Teachers can only access Scores for the current Term.",
            403
        );
    }

    return findTeacherAccessibleStudentScores({
        ...filters,

        teacherId:
            user.id,

        academicYearId,

        termId,
    });
}


// Returns one Score after checking Teacher Class access.
export async function getStudentScoreByIdService(
    id,
    user
) {
    const studentScore =
        await findStudentScoreById(
            id
        );

    if (
        !studentScore
    ) {
        throw new AppError(
            "Student score not found.",
            404
        );
    }

    await ensureAssessmentAccess(
        user,
        studentScore.assessment
    );

    return studentScore;
}


// Updates an existing Score after rechecking both authorization
// and academic correctness.
export async function updateStudentScoreService(
    id,
    data,
    user
) {
    const studentScore =
        await findStudentScoreById(
            id
        );

    if (
        !studentScore
    ) {
        throw new AppError(
            "Student score not found.",
            404
        );
    }

    await ensureAssessmentAccess(
        user,
        studentScore.assessment
    );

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
