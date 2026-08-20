import { z } from "zod";

export const createSubjectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2)
        .max(100),

    code: z
        .string()
        .trim()
        .min(2)
        .max(20)
        .toUpperCase(),
});

export const updateSubjectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2)
        .max(100)
        .optional(),

    code: z
        .string()
        .trim()
        .min(2)
        .max(20)
        .toUpperCase()
        .optional(),

    status: z
        .enum(["ACTIVE", "ARCHIVED"])
        .optional(),
});

export const getSubjectsSchema = z.object({
    status: z
        .enum(["ACTIVE", "ARCHIVED"])
        .optional(),
});
