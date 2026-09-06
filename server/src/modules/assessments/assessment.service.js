/**
 * Assessment Service Module
 *
 * Contains Assessment business rules and role-aware access control.
 *
 * ADMIN:
 * - may work with Assessments for every Class.
 *
 * TEACHER:
 * - may view, create, update, and archive Assessments only
 *   for Classes assigned to them for the Assessment's
 *   Academic Year and Term.
 *
 * Teacher restrictions are enforced here rather than relying
 * only on frontend filtering or route visibility.
 */

import {
    AppError,
} from "../../utils/AppError.js";

import {
    archiveAssessment,
    createAssessment,
    findAssessmentByDefinition,
    findAssessmentById,
    findAssessments,
    findClassById,
    findClassSubject,
    findSubjectById,
    findTeacherAccessibleAssessments,
    findTermById,
    updateAssessment,
} from "./assessment.repository.js";

import {
    findCurrentAcademicYear,
    findCurrentTermForAcademicYear,
    findTeacherAssignedClassById,
} from "../classes/class.repository.js";


// Verifies that a Teacher is assigned to a Class
// for the supplied Academic Year and Term.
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
            "You are not allowed to manage assessments.",
            403
        );
    }


    const assignedClass =
        await findTeacherAssignedClassById({
            classId,

            teacherId:
                user.id,

            academicYearId,

            termId,
        });


    if (!assignedClass) {
        throw new AppError(
            "You are not assigned to this class for the selected academic year and term.",
            403
        );
    }
}


// Resolves the Academic Year belonging to a Term.
async function resolveAssessmentTerm(
    termId
) {
    const term =
        await findTermById(
            termId
        );


    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }


    return term;
}


// Resolves the school period used when a Teacher lists Assessments.
async function resolveTeacherAssessmentPeriod(
    termId
) {
    if (termId) {
        const term =
            await resolveAssessmentTerm(
                termId
            );


        return {
            academicYearId:
                term.academicYearId,

            termId:
                term.id,
        };
    }


    const currentAcademicYear =
        await findCurrentAcademicYear();


    if (!currentAcademicYear) {
        throw new AppError(
            "No current academic year has been configured.",
            409
        );
    }


    const currentTerm =
        await findCurrentTermForAcademicYear(
            currentAcademicYear.id
        );


    if (!currentTerm) {
        throw new AppError(
            "No current term has been configured.",
            409
        );
    }


    return {
        academicYearId:
            currentAcademicYear.id,

        termId:
            currentTerm.id,
    };
}


// Validates the Class, Subject, Term, and Class-Subject relationship.
async function validateAssessmentContext({
    classId,
    subjectId,
    termId,
}) {
    const [
        schoolClass,
        subject,
        term,
        classSubject,
    ] =
        await Promise.all([
            findClassById(
                classId
            ),

            findSubjectById(
                subjectId
            ),

            findTermById(
                termId
            ),

            findClassSubject(
                classId,
                subjectId
            ),
        ]);


    if (!schoolClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }


    if (!subject) {
        throw new AppError(
            "Subject not found.",
            404
        );
    }


    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }


    if (!classSubject) {
        throw new AppError(
            "This subject is not assigned to the specified class.",
            400
        );
    }


    return {
        schoolClass,
        subject,
        term,
    };
}


// Creates an Assessment after validating academic context
// and Teacher-Class assignment.
export async function createAssessmentService({
    user,
    data,
}) {
    const {
        term,
    } =
        await validateAssessmentContext({
            classId:
                data.classId,

            subjectId:
                data.subjectId,

            termId:
                data.termId,
        });


    await ensureTeacherClassAccess({
        user,

        classId:
            data.classId,

        academicYearId:
            term.academicYearId,

        termId:
            data.termId,
    });


    const duplicateAssessment =
        await findAssessmentByDefinition({
            classId:
                data.classId,

            subjectId:
                data.subjectId,

            termId:
                data.termId,

            name:
                data.name,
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


// Returns Assessments according to the authenticated User's permissions.
export async function getAssessmentsService({
    user,
    filters,
}) {
    if (
        user.role ===
        "ADMIN"
    ) {
        return findAssessments(
            filters
        );
    }


    if (
        user.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "You are not allowed to access assessments.",
            403
        );
    }


    const period =
        await resolveTeacherAssessmentPeriod(
            filters.termId
        );


    return findTeacherAccessibleAssessments({
        teacherId:
            user.id,

        academicYearId:
            period.academicYearId,

        termId:
            period.termId,

        classId:
            filters.classId,

        subjectId:
            filters.subjectId,

        type:
            filters.type,

        quarter:
            filters.quarter,

        status:
            filters.status,
    });
}


// Returns one Assessment after checking Teacher-Class assignment.
export async function getAssessmentByIdService({
    id,
    user,
}) {
    const assessment =
        await findAssessmentById(
            id
        );


    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }


    await ensureTeacherClassAccess({
        user,

        classId:
            assessment.classId,

        academicYearId:
            assessment.term.academicYearId,

        termId:
            assessment.termId,
    });


    return assessment;
}


// Updates an Assessment only when the authenticated User
// can access both the existing and resulting Assessment context.
export async function updateAssessmentService({
    id,
    user,
    data,
}) {
    const assessment =
        await findAssessmentById(
            id
        );


    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }


    // The Teacher must first own the Assessment's existing Class.
    await ensureTeacherClassAccess({
        user,

        classId:
            assessment.classId,

        academicYearId:
            assessment.term.academicYearId,

        termId:
            assessment.termId,
    });


    const nextClassId =
        data.classId ??
        assessment.classId;

    const nextSubjectId =
        data.subjectId ??
        assessment.subjectId;

    const nextTermId =
        data.termId ??
        assessment.termId;


    const {
        term,
    } =
        await validateAssessmentContext({
            classId:
                nextClassId,

            subjectId:
                nextSubjectId,

            termId:
                nextTermId,
        });


    // If a Teacher changes Class or Term, the resulting Assessment
    // must still belong to a Class assigned to that Teacher.
    await ensureTeacherClassAccess({
        user,

        classId:
            nextClassId,

        academicYearId:
            term.academicYearId,

        termId:
            nextTermId,
    });


    const nextName =
        data.name ??
        assessment.name;


    const definitionChanged =
        nextClassId !==
            assessment.classId ||
        nextSubjectId !==
            assessment.subjectId ||
        nextTermId !==
            assessment.termId ||
        nextName !==
            assessment.name;


    if (definitionChanged) {
        const duplicateAssessment =
            await findAssessmentByDefinition({
                classId:
                    nextClassId,

                subjectId:
                    nextSubjectId,

                termId:
                    nextTermId,

                name:
                    nextName,
            });


        if (
            duplicateAssessment &&
            duplicateAssessment.id !==
                assessment.id
        ) {
            throw new AppError(
                "An assessment with this name already exists for the specified class, subject, and term.",
                409
            );
        }
    }


    return updateAssessment(
        id,
        data
    );
}


// Archives an Assessment only when the authenticated User
// is assigned to its Class.
export async function archiveAssessmentService({
    id,
    user,
}) {
    const assessment =
        await findAssessmentById(
            id
        );


    if (!assessment) {
        throw new AppError(
            "Assessment not found.",
            404
        );
    }


    await ensureTeacherClassAccess({
        user,

        classId:
            assessment.classId,

        academicYearId:
            assessment.term.academicYearId,

        termId:
            assessment.termId,
    });


    if (
        assessment.status ===
        "ARCHIVED"
    ) {
        throw new AppError(
            "Assessment is already archived.",
            409
        );
    }


    return archiveAssessment(
        id
    );
}
