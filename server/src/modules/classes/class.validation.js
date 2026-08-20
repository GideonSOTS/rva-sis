import { z } from "zod";

export const createClassSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2)
        .max(50),

    level: z
        .string()
        .trim()
        .min(1)
        .max(30),
});

export const updateClassSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2)
        .max(50)
        .optional(),

    level: z
        .string()
        .trim()
        .min(1)
        .max(30)
        .optional(),

    status: z
        .enum(["ACTIVE", "ARCHIVED"])
        .optional(),
});

export const getClassesSchema = z.object({
    status: z
        .enum(["ACTIVE", "ARCHIVED"])
        .optional(),
});
