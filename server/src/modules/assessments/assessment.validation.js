import { z } from "zod";

export const assessmentTypes = [
    "TEST",
    "ASSIGNMENT",
    "CONTINUOUS_ASSESSMENT",
    "EXAM",
];

export const createAssessmentSchema = z.object({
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

    type: z.enum(assessmentTypes),

    maxScore: z.coerce
        .number()
        .positive(),

    status: z
        .string()
        .trim()
        .optional(),
});

export const updateAssessmentSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1)
        .max(100)
        .optional(),

    type: z
        .enum(assessmentTypes)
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

export const getAssessmentsSchema = z.object({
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
        .enum(assessmentTypes)
        .optional(),

    status: z
        .string()
        .trim()
        .optional(),
});
