/**
 * School Calendar Validation
 *
 * Validates Admin-created School Calendar overrides.
 *
 * Calendar dates are received in YYYY-MM-DD format and normalized by
 * the service before being stored by Prisma.
 */

import {
    z,
} from "zod";


const datePattern =
    /^\d{4}-\d{2}-\d{2}$/;


// Creates the reusable School Calendar date validator.
function schoolDateSchema() {
    return z.string()
        .regex(
            datePattern,
            "Date must use YYYY-MM-DD format."
        );
}


// Validates creation of one School Calendar override.
export const createSchoolCalendarDaySchema =
    z.object({
        date:
            schoolDateSchema(),

        isSchoolDay:
            z.boolean(),

        title:
            z.string()
                .trim()
                .max(120)
                .optional()
                .nullable(),

        notes:
            z.string()
                .trim()
                .max(500)
                .optional()
                .nullable(),
    });


// Validates updates to one School Calendar override.
export const updateSchoolCalendarDaySchema =
    z.object({
        date:
            schoolDateSchema()
                .optional(),

        isSchoolDay:
            z.boolean()
                .optional(),

        title:
            z.string()
                .trim()
                .max(120)
                .optional()
                .nullable(),

        notes:
            z.string()
                .trim()
                .max(500)
                .optional()
                .nullable(),
    })
        .refine(
            (data) =>
                Object.keys(data).length > 0,
            {
                message:
                    "Provide at least one field to update.",
            }
        );
