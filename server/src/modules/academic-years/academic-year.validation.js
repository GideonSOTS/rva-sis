import { z } from "zod";

export const createAcademicYearSchema = z.object({
    name: z
        .string()
        .trim()
        .min(4)
        .max(20),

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

export const updateAcademicYearSchema = z.object({
    name: z
        .string()
        .trim()
        .min(4)
        .max(20)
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
        if (
            data.startDate &&
            data.endDate
        ) {
            return data.endDate > data.startDate;
        }

        return true;
    },
    {
        message: "End date must be after start date.",
        path: ["endDate"],
    }
);

export const getAcademicYearsSchema = z.object({
    status: z
        .enum(["ACTIVE", "ARCHIVED"])
        .optional(),
});
