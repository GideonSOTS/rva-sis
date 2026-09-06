/**
 * Enrollment Service Module
 *
 * Contains Enrollment business rules and role-aware access.
 *
 * ADMIN:
 * - can access all Enrollments.
 *
 * TEACHER:
 * - can access only Enrollments belonging to Classes assigned
 *   to them for the relevant Academic Year and Term.
 */

import {
    AppError,
} from "../../utils/AppError.js";


import {
    createEnrollment,
    findEnrollmentById,
    findEnrollmentByPeriod,
    findEnrollments,
    findTeacherAccessibleEnrollmentById,
    findTeacherAccessibleEnrollments,
    updateEnrollmentStatus,
} from "./enrollment.repository.js";


import {
    findStudentById,
} from "../students/student.repository.js";


import {
    findAcademicYearById,
} from "../academic-years/academic-year.repository.js";


import {
    findTermById,
} from "../terms/term.repository.js";


import {
    findClassAccessTermById,
    findClassById,
    findCurrentAcademicYear,
    findCurrentTermForAcademicYear,
} from "../classes/class.repository.js";


// Resolves the school period used for Teacher Enrollment access.
async function resolveTeacherEnrollmentPeriod({
    academicYearId,
    termId,
}) {
    if (
        Boolean(
            academicYearId
        ) !==
        Boolean(
            termId
        )
    ) {
        throw new AppError(
            "Academic year and term must be selected together.",
            400
        );
    }


    if (
        academicYearId &&
        termId
    ) {
        const term =
            await findClassAccessTermById(
                termId
            );


        if (!term) {
            throw new AppError(
                "Term not found.",
                404
            );
        }


        if (
            term.academicYearId !==
            academicYearId
        ) {
            throw new AppError(
                "Selected term does not belong to the selected academic year.",
                400
            );
        }


        return {
            academicYearId,
            termId,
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


// Creates a Student Enrollment.
export async function createEnrollmentService(
    data
) {
    const student =
        await findStudentById(
            data.studentId
        );


    if (!student) {
        throw new AppError(
            "Student not found.",
            404
        );
    }


    const academicYear =
        await findAcademicYearById(
            data.academicYearId
        );


    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }


    const term =
        await findTermById(
            data.termId
        );


    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }


    if (
        term.academicYearId !==
        data.academicYearId
    ) {
        throw new AppError(
            "Selected term does not belong to the selected academic year.",
            400
        );
    }


    const schoolClass =
        await findClassById(
            data.classId
        );


    if (!schoolClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }


    const existingEnrollment =
        await findEnrollmentByPeriod(
            data.studentId,
            data.academicYearId,
            data.termId
        );


    if (
        existingEnrollment
    ) {
        throw new AppError(
            "Student is already enrolled for this academic year and term.",
            409
        );
    }


    try {
        return await createEnrollment({
            studentId:
                data.studentId,

            classId:
                data.classId,

            academicYearId:
                data.academicYearId,

            termId:
                data.termId,

            status:
                "ACTIVE",
        });
    } catch (
        error
    ) {
        if (
            error?.code ===
            "P2002"
        ) {
            throw new AppError(
                "Student is already enrolled for this academic year and term.",
                409
            );
        }


        throw error;
    }
}


// Returns one Enrollment according to the authenticated User's permissions.
export async function getEnrollmentByIdService({
    id,
    user,
    academicYearId,
    termId,
}) {
    if (
        user.role ===
        "ADMIN"
    ) {
        const enrollment =
            await findEnrollmentById(
                id
            );


        if (!enrollment) {
            throw new AppError(
                "Enrollment not found.",
                404
            );
        }


        return enrollment;
    }


    const period =
        await resolveTeacherEnrollmentPeriod({
            academicYearId,
            termId,
        });


    const enrollment =
        await findTeacherAccessibleEnrollmentById({
            enrollmentId:
                id,

            teacherId:
                user.id,

            academicYearId:
                period.academicYearId,

            termId:
                period.termId,
        });


    if (!enrollment) {
        throw new AppError(
            "You are not allowed to access this enrollment.",
            403
        );
    }


    return enrollment;
}


// Returns Enrollments according to the authenticated User's permissions.
export async function getEnrollmentsService({
    user,
    studentId,
    classId,
    academicYearId,
    termId,
    status,
}) {
    if (
        user.role ===
        "ADMIN"
    ) {
        return findEnrollments({
            studentId,
            classId,
            academicYearId,
            termId,
            status,
        });
    }


    const period =
        await resolveTeacherEnrollmentPeriod({
            academicYearId,
            termId,
        });


    return findTeacherAccessibleEnrollments({
        teacherId:
            user.id,

        academicYearId:
            period.academicYearId,

        termId:
            period.termId,

        studentId,

        classId,

        status,
    });
}


// Updates Enrollment status.
export async function updateEnrollmentStatusService(
    id,
    status
) {
    const enrollment =
        await findEnrollmentById(
            id
        );


    if (!enrollment) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }


    if (
        enrollment.status ===
        status
    ) {
        throw new AppError(
            `Enrollment is already ${status}.`,
            409
        );
    }


    const allowedTransitions = {
        ACTIVE: [
            "COMPLETED",
            "WITHDRAWN",
        ],

        COMPLETED:
            [],

        WITHDRAWN:
            [],
    };


    const allowed =
        allowedTransitions[
            enrollment.status
        ] ??
        [];


    if (
        !allowed.includes(
            status
        )
    ) {
        throw new AppError(
            `Cannot change enrollment status from ${enrollment.status} to ${status}.`,
            409
        );
    }


    return updateEnrollmentStatus(
        id,
        status
    );
}
