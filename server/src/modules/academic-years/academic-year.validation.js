/**
 * Academic Year Validation Module
 *
 * This module validates data entering the Academic Year API.
 *
 * Key concepts:
 *
 * - An Academic Year represents one school session, for example 2026/2027.
 * - startDate marks when the session begins.
 * - endDate marks when the session finishes.
 * - isCurrent identifies the session the school is presently operating.
 * - status determines whether the session is ACTIVE or ARCHIVED.
 *
 * Only the service layer decides important business rules such as
 * whether dates overlap or whether a current year may be archived.
 */

import {
    z,
} from "zod";

const dateSchema =
    z
        .string()
        .trim()
        .regex(
            /^\d{4}-\d{2}-\d{2}$/,
            "Date must use YYYY-MM-DD format."
        );


export const createAcademicYearSchema =
    z.object({
        name: z
            .string()
            .trim()
            .min(
                3,
                "Academic year name is required."
            )
            .max(30),

        startDate:
            dateSchema,

        endDate:
            dateSchema,

        isCurrent:
            z.boolean()
                .optional(),
    });


export const updateAcademicYearSchema =
    z.object({
        name: z
            .string()
            .trim()
            .min(3)
            .max(30)
            .optional(),

        startDate:
            dateSchema
                .optional(),

        endDate:
            dateSchema
                .optional(),
    });


export const updateAcademicYearStatusSchema =
    z.object({
        status:
            z.enum([
                "ACTIVE",
                "ARCHIVED",
            ]),
    });


export const getAcademicYearsSchema =
    z.object({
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
