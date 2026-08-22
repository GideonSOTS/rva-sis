import { z } from "zod";

export const createAttendanceSchema = z.object({
    enrollmentId: z.coerce
        .number()
        .int()
        .positive(),

    date: z.coerce.date(),

    status: z.enum([
        "PRESENT",
        "ABSENT",
        "LATE",
        "EXCUSED",
    ]),

    remarks: z
        .string()
        .trim()
        .optional(),
});

export const updateAttendanceSchema = z.object({
    status: z.enum([
        "PRESENT",
        "ABSENT",
        "LATE",
        "EXCUSED",
    ]),

    remarks: z
        .string()
        .trim()
        .optional(),
});
