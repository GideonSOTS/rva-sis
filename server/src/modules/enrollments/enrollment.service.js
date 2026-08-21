import { AppError } from "../../utils/AppError.js";

import {
    findEnrollmentById,
    findEnrollmentByPeriod,
    createEnrollment,
    findEnrollments,
    updateEnrollmentStatus,
} from "./enrollment.repository.js";

import {findStudentById} from "../students/student.repository.js"
import {findAcademicYearById} from "../academic-years/academic-year.repository.js"
import {findTermById} from "../terms/term.repository.js"
import {findClassById} from "../classes/class.repository.js"


export async function createEnrollmentService(data) {
    const student = await findStudentById(data.studentId);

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
        await findTermById(data.termId);

    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    const schoolClass =
        await findClassById(data.classId);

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

    if (existingEnrollment) {
        throw new AppError(
            "Student is already enrolled for this academic year and term.",
            409
        );
    }

    return createEnrollment({
        studentId: data.studentId,
        classId: data.classId,
        academicYearId: data.academicYearId,
        termId: data.termId,
        status: "ACTIVE",
    });
}

export async function getEnrollmentByIdService(id) {
    const enrollment =
        await findEnrollmentById(id);

    if (!enrollment) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }

    return enrollment;
}

export async function getEnrollmentsService(filters) {
    return findEnrollments(filters);
}

export async function updateEnrollmentStatusService(
    id,
    status
) {
    const enrollment =
        await findEnrollmentById(id);

    if (!enrollment) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }

    if (enrollment.status === status) {
        throw new AppError(
            `Enrollment is already ${status}.`,
            409
        );
    }

    return updateEnrollmentStatus(
        id,
        status
    );
}
