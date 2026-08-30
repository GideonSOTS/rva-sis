/**
 * Assessment Validation Module
 *
 * This module validates assessment-related API input.
 *
 * Every new assessment must now belong to one reporting quarter.
 *
 * Quarter meaning:
 * FIRST  = first reporting period
 * SECOND = second reporting period
 * THIRD  = third reporting period
 * FOURTH = final reporting period of the term
 */

import {
    z,
} from "zod";

export const assessmentTypes = [
    "TEST",
    "ASSIGNMENT",
    "CONTINUOUS_ASSESSMENT",
    "EXAM",
];

export const resultQuarters = [
    "FIRST",
    "SECOND",
    "THIRD",
    "FOURTH",
];

export const createAssessmentSchema =
    z.object({
        classId: z.coerce
            .number()
            .int()
            .positive(),

        subjectId: z.coerce
            .number()
            .int()
            .positive(),

        termId: z.coerce
            .number()
            .int()
            .positive(),

        name: z
            .string()
            .trim()
            .min(1)
            .max(100),

        type: z.enum(
            assessmentTypes
        ),

        // New assessments must explicitly identify their reporting quarter.
        quarter: z.enum(
            resultQuarters
        ),

        maxScore: z.coerce
            .number()
            .positive(),

        status: z
            .string()
            .trim()
            .optional(),
    });


export const updateAssessmentSchema =
    z.object({
        name: z
            .string()
            .trim()
            .min(1)
            .max(100)
            .optional(),

        type: z
            .enum(
                assessmentTypes
            )
            .optional(),

        quarter: z
            .enum(
                resultQuarters
            )
            .optional(),

        maxScore: z.coerce
            .number()
            .positive()
            .optional(),

        status: z
            .string()
            .trim()
            .optional(),
    });


export const getAssessmentsSchema =
    z.object({
        classId: z.coerce
            .number()
            .int()
            .positive()
            .optional(),

        subjectId: z.coerce
            .number()
            .int()
            .positive()
            .optional(),

        termId: z.coerce
            .number()
            .int()
            .positive()
            .optional(),

        type: z
            .enum(
                assessmentTypes
            )
            .optional(),

        quarter: z
            .enum(
                resultQuarters
            )
            .optional(),

        status: z
            .string()
            .trim()
            .optional(),
    });
