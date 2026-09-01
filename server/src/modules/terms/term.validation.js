/**
 * Term Validation Module
 *
 * This module validates all data entering the Term API.
 *
 * Key concepts:
 *
 * - Every Term belongs to one Academic Year.
 * - A school session contains First, Second and Third Term only.
 * - Term dates must use YYYY-MM-DD format.
 * - The service layer performs deeper rules such as checking whether
 *   dates fall inside the Academic Year and whether terms overlap.
 */

import {
    z,
} from "zod";

export const TERM_NAMES = [
    "First Term",
    "Second Term",
    "Third Term",
];

const dateSchema =
    z
        .string()
        .trim()
        .regex(
            /^\d{4}-\d{2}-\d{2}$/,
            "Date must use YYYY-MM-DD format."
        );


export const createTermSchema =
    z.object({
        academicYearId:
            z.coerce
                .number()
                .int()
                .positive(),

        name:
            z.enum(
                TERM_NAMES
            ),

        startDate:
            dateSchema,

        endDate:
            dateSchema,

        isCurrent:
            z.boolean()
                .optional()
                .default(false),
    });


export const updateTermSchema =
    z.object({
        name:
            z.enum(
                TERM_NAMES
            )
            .optional(),

        startDate:
            dateSchema
                .optional(),

        endDate:
            dateSchema
                .optional(),
    });


export const updateTermStatusSchema =
    z.object({
        status:
            z.enum([
                "ACTIVE",
                "ARCHIVED",
            ]),
    });


export const getTermsSchema =
    z.object({
        academicYearId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),

        status:
            z.enum([
                "ACTIVE",
                "ARCHIVED",
            ])
            .optional(),

        isCurrent:
            z
                .enum([
                    "true",
                    "false",
                ])
                .optional()
                .transform(
                    (value) => {
                        if (
                            value ===
                            undefined
                        ) {
                            return undefined;
                        }

                        return (
                            value ===
                            "true"
                        );
                    }
                ),
    });
