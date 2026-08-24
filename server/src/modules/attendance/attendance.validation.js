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

const attendanceRecordSchema = z.object({
    enrollmentId: z.coerce
        .number()
        .int()
        .positive(),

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

export const createBulkAttendanceSchema = z.object({
    date: z.coerce.date(),

    records: z.array(attendanceRecordSchema)
        .min(1),
}).superRefine((data, ctx) => {
    const enrollmentIds =
        data.records.map(
            (record) => record.enrollmentId
        );

    const uniqueEnrollmentIds =
        new Set(enrollmentIds);

    if (
        uniqueEnrollmentIds.size !==
        enrollmentIds.length
    ) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message:
                "Duplicate enrollment IDs are not allowed.",
            path: ["records"],
        });
    }
});
