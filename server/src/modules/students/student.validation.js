import { z } from "zod";

export const createStudentSchema = z.object({
    admissionNo: z
        .string()
        .trim()
        .min(1, "Admission number is required."),

    firstName: z
        .string()
        .trim()
        .min(2, "First name must contain at least 2 characters."),

    lastName: z
        .string()
        .trim()
        .min(2, "Last name must contain at least 2 characters."),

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
        .min(1, "Gender is required."),

    address: z
        .string()
        .trim()
        .optional(),

    status: z
        .string()
        .trim()
        .optional(),
});

export const getStudentsSchema = z.object({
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
});