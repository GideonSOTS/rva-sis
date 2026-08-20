import { z } from "zod";

export const createEnrollmentSchema = z.object({
    studentId: z.coerce
        .number()
        .int()
        .positive(),

    classId: z.coerce
        .number()
        .int()
        .positive(),

    academicYearId: z.coerce
        .number()
        .int()
        .positive(),

    termId: z.coerce
        .number()
        .int()
        .positive(),
});

export const getEnrollmentsSchema = z.object({
    studentId: z.coerce
        .number()
        .int()
        .positive()
        .optional(),

    classId: z.coerce
        .number()
        .int()
        .positive()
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

    status: z
        .enum(["ACTIVE", "COMPLETED", "WITHDRAWN"])
        .optional(),
});
