import { z } from "zod";

export const createTermSchema = z.object({
    academicYearId: z
        .coerce
        .number()
        .int()
        .positive(),

    name: z
        .string()
        .trim()
        .min(3)
        .max(30),

    startDate: z
        .coerce
        .date(),

    endDate: z
        .coerce
        .date(),

    isCurrent: z
        .boolean()
        .optional()
        .default(false),
}).refine(
    (data) => data.endDate > data.startDate,
    {
        message: "End date must be after start date.",
        path: ["endDate"],
    }
);

export const updateTermSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3)
        .max(30)
        .optional(),

    startDate: z
        .coerce
        .date()
        .optional(),

    endDate: z
        .coerce
        .date()
        .optional(),

    status: z
        .enum(["ACTIVE", "ARCHIVED"])
        .optional(),
}).refine(
    (data) => {
        if (data.startDate && data.endDate) {
            return data.endDate > data.startDate;
        }

        return true;
    },
    {
        message: "End date must be after start date.",
        path: ["endDate"],
    }
);

export const getTermsSchema = z.object({
    academicYearId: z
        .coerce
        .number()
        .int()
        .positive()
        .optional(),

    status: z
        .enum(["ACTIVE", "ARCHIVED"])
        .optional(),
});
