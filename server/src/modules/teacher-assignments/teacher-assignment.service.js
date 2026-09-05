/**
 * Teacher Assignment Service
 *
 * Implements the business rules for assigning Teachers to Classes.
 *
 * Rules:
 * - Only Users whose role is TEACHER may be assigned.
 * - The Class, Academic Year, and Term must exist.
 * - The Term must belong to the selected Academic Year.
 * - Duplicate assignments are rejected.
 */

import { AppError } from "../../utils/AppError.js";

import {
    createTeacherAssignment,
    deleteTeacherAssignment,
    findAssignmentAcademicYearById,
    findAssignmentClassById,
    findAssignmentTermById,
    findDuplicateTeacherAssignment,
    findTeacherAssignmentById,
    findTeacherAssignments,
    findTeacherById,
} from "./teacher-assignment.repository.js";


// Creates a validated Teacher ↔ Class assignment.
export async function createTeacherAssignmentService(
    data
) {
    const teacher =
        await findTeacherById(
            data.teacherId
        );

    if (!teacher) {
        throw new AppError(
            "Teacher not found.",
            404
        );
    }

    if (
        teacher.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "Only users with the TEACHER role can be assigned to classes.",
            400
        );
    }

    const schoolClass =
        await findAssignmentClassById(
            data.classId
        );

    if (!schoolClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }

    const academicYear =
        await findAssignmentAcademicYearById(
            data.academicYearId
        );

    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    const term =
        await findAssignmentTermById(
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

    const existingAssignment =
        await findDuplicateTeacherAssignment(
            data
        );

    if (existingAssignment) {
        throw new AppError(
            "This teacher is already assigned to this class for the selected term.",
            409
        );
    }

    return createTeacherAssignment(
        data
    );
}


// Returns assignments using administrator filters.
export async function getTeacherAssignmentsService(
    filters
) {
    return findTeacherAssignments(
        filters
    );
}


// Returns assignments belonging to the currently signed-in Teacher.
export async function getMyTeacherAssignmentsService(
    teacherId,
    filters
) {
    return findTeacherAssignments({
        ...filters,
        teacherId,
    });
}


// Removes an existing assignment.
export async function deleteTeacherAssignmentService(
    id
) {
    const assignment =
        await findTeacherAssignmentById(
            id
        );

    if (!assignment) {
        throw new AppError(
            "Teacher assignment not found.",
            404
        );
    }

    await deleteTeacherAssignment(
        id
    );

    return assignment;
}
