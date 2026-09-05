/**
 * Teacher Assignment Controller
 *
 * Handles HTTP requests for Teacher ↔ Class assignments.
 *
 * Administrators manage assignments while Teachers may read
 * only their own assignments through the /me endpoint.
 */

import {
    createTeacherAssignmentService,
    deleteTeacherAssignmentService,
    getMyTeacherAssignmentsService,
    getTeacherAssignmentsService,
} from "./teacher-assignment.service.js";

import {
    createTeacherAssignmentSchema,
    getTeacherAssignmentsSchema,
    teacherAssignmentIdSchema,
} from "./teacher-assignment.validation.js";


// Returns all assignments matching administrator filters.
export async function getTeacherAssignments(
    req,
    res,
    next
) {
    const validation =
        getTeacherAssignmentsSchema.safeParse(
            req.query
        );

    if (!validation.success) {
        return res.status(400).json({
            message:
                "Invalid teacher assignment filters.",

            errors:
                validation.error.flatten(),
        });
    }

    try {
        const assignments =
            await getTeacherAssignmentsService(
                validation.data
            );

        return res.status(200).json({
            assignments,
        });
    } catch (error) {
        next(error);
    }
}


// Returns only assignments belonging to the signed-in Teacher.
export async function getMyTeacherAssignments(
    req,
    res,
    next
) {
    const validation =
        getTeacherAssignmentsSchema
            .omit({
                teacherId: true,
            })
            .safeParse(
                req.query
            );

    if (!validation.success) {
        return res.status(400).json({
            message:
                "Invalid teacher assignment filters.",

            errors:
                validation.error.flatten(),
        });
    }

    try {
        const assignments =
            await getMyTeacherAssignmentsService(
                req.user.id,
                validation.data
            );

        return res.status(200).json({
            assignments,
        });
    } catch (error) {
        next(error);
    }
}


// Creates one Teacher ↔ Class assignment.
export async function createTeacherAssignment(
    req,
    res,
    next
) {
    const validation =
        createTeacherAssignmentSchema.safeParse(
            req.body
        );

    if (!validation.success) {
        return res.status(400).json({
            message:
                "Validation failed.",

            errors:
                validation.error.flatten(),
        });
    }

    try {
        const assignment =
            await createTeacherAssignmentService(
                validation.data
            );

        return res.status(201).json({
            message:
                "Teacher assigned to class successfully.",

            assignment,
        });
    } catch (error) {
        next(error);
    }
}


// Deletes one Teacher ↔ Class assignment.
export async function removeTeacherAssignment(
    req,
    res,
    next
) {
    const validation =
        teacherAssignmentIdSchema.safeParse(
            req.params
        );

    if (!validation.success) {
        return res.status(400).json({
            message:
                "Invalid teacher assignment ID.",
        });
    }

    try {
        const assignment =
            await deleteTeacherAssignmentService(
                validation.data.id
            );

        return res.status(200).json({
            message:
                "Teacher assignment removed successfully.",

            assignment,
        });
    } catch (error) {
        next(error);
    }
}
