/**
 * Result Validation Module
 *
 * This module validates requests entering the Results API.
 *
 * A result is generated for one Enrollment and one reporting quarter.
 */

import {
    z,
} from "zod";

export const resultQuarters = [
    "FIRST",
    "SECOND",
    "THIRD",
    "FOURTH",
];

export const generateResultSchema =
    z.object({
        enrollmentId:
            z.coerce
                .number()
                .int()
                .positive(),

        quarter:
            z.enum(
                resultQuarters
            ),
    });


export const getResultsQuerySchema =
    z.object({
        enrollmentId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),

        studentId:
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

        classId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),

        quarter:
            z.enum(
                resultQuarters
            )
            .optional(),

        status:
            z.enum([
                "DRAFT",
                "PUBLISHED",
            ])
            .optional(),
    });
