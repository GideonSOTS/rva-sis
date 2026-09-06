/**
 * Student Validation Module
 *
 * Defines validation rules for Student API requests.
 *
 * Student listing accepts optional Academic Year and Term IDs
 * so Teacher access can be checked against a specific period.
 */

import {
    z,
} from "zod";


export const createStudentSchema =
    z.object({
        admissionNo: z
            .string()
            .trim()
            .min(
                1,
                "Admission number is required."
            ),

        firstName: z
            .string()
            .trim()
            .min(
                2,
                "First name must contain at least 2 characters."
            ),

        lastName: z
            .string()
            .trim()
            .min(
                2,
                "Last name must contain at least 2 characters."
            ),

        middleName: z
            .string()
            .trim()
            .optional(),

        dateOfBirth: z
            .string()
            .optional(),

        gender: z
            .string()
            .trim()
            .min(
                1,
                "Gender is required."
            ),

        address: z
            .string()
            .trim()
            .optional(),

        status: z
            .string()
            .trim()
            .optional(),
    });


export const getStudentsSchema =
    z.object({
        page: z.coerce
            .number()
            .int()
            .min(1)
            .default(1),

        limit: z.coerce
            .number()
            .int()
            .min(1)
            .max(100)
            .default(10),

        search: z
            .string()
            .trim()
            .optional(),

        status: z
            .string()
            .trim()
            .optional(),

        academicYearId: z.coerce
            .number()
            .int()
            .positive()
            .optional(),

        termId: z.coerce
            .number()
            .int()
            .positive()
            .optional(),
    });


export const updateStudentSchema =
    z
        .object({
            admissionNo: z
                .string()
                .trim()
                .min(
                    1,
                    "Admission number cannot be empty."
                )
                .optional(),

            firstName: z
                .string()
                .trim()
                .min(
                    2,
                    "First name must contain at least 2 characters."
                )
                .optional(),

            lastName: z
                .string()
                .trim()
                .min(
                    2,
                    "Last name must contain at least 2 characters."
                )
                .optional(),

            middleName: z
                .string()
                .trim()
                .optional(),

            dateOfBirth: z
                .string()
                .optional(),

            gender: z
                .string()
                .trim()
                .min(
                    1,
                    "Gender cannot be empty."
                )
                .optional(),

            address: z
                .string()
                .trim()
                .optional(),

            status: z
                .string()
                .trim()
                .optional(),
        })
        .refine(
            (
                data
            ) =>
                Object.keys(
                    data
                ).length >
                0,
            {
                message:
                    "At least one field must be provided.",
            }
        );


export const createStudentParentSchema =
    z.object({
        parentId: z.coerce
            .number()
            .int()
            .positive(),

        relationship: z
            .string()
            .trim()
            .min(
                2,
                "Relationship is required."
            )
            .max(50),

        phone: z
            .string()
            .trim()
            .min(7)
            .max(20)
            .optional(),

        isPrimary: z
            .boolean()
            .default(false),
    });
