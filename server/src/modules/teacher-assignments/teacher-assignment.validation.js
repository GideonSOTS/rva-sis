/**
 * Teacher Assignment Validation
 *
 * Validates administrator requests that assign a Teacher
 * to a Class for a specific Academic Year and Term.
 */

import { z } from "zod";


// Validates a new teacher-to-class assignment.
export const createTeacherAssignmentSchema =
    z.object({
        teacherId:
            z.coerce
                .number()
                .int()
                .positive(),

        classId:
            z.coerce
                .number()
                .int()
                .positive(),

        academicYearId:
            z.coerce
                .number()
                .int()
                .positive(),

        termId:
            z.coerce
                .number()
                .int()
                .positive(),
    });


// Validates optional assignment-list filters.
export const getTeacherAssignmentsSchema =
    z.object({
        teacherId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),

        classId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),

        academicYearId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),

        termId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),
    });


// Validates an assignment route ID.
export const teacherAssignmentIdSchema =
    z.object({
        id:
            z.coerce
                .number()
                .int()
                .positive(),
    });
