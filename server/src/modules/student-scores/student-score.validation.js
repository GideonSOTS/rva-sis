/**
 * Student Score Validation Module
 *
 * This module validates all incoming data for the Student Score API.
 *
 * Key concepts:
 * - assessmentId identifies the test, assignment, CA, or exam.
 * - enrollmentId identifies the student's enrollment for a class and term.
 * - score is the mark earned by that student.
 * - bulk entry allows one assessment to receive scores for many students.
 *
 * Validation happens before the request reaches the business logic.
 */

import { z } from "zod";

const scoreValueSchema = z.coerce
    .number()
    .finite()
    .min(0);

const scoreRecordSchema = z.object({
    enrollmentId: z.coerce
        .number()
        .int()
        .positive(),

    score: scoreValueSchema,
});

export const createStudentScoreSchema =
    z.object({
        assessmentId: z.coerce
            .number()
            .int()
            .positive(),

        enrollmentId: z.coerce
            .number()
            .int()
            .positive(),

        score: scoreValueSchema,
    });

export const createBulkStudentScoresSchema =
    z
        .object({
            assessmentId: z.coerce
                .number()
                .int()
                .positive(),

            records: z
                .array(scoreRecordSchema)
                .min(1),
        })
        // Prevent the same enrollment from appearing twice in one request.
        .superRefine((data, ctx) => {
            const enrollmentIds =
                data.records.map(
                    (record) =>
                        record.enrollmentId
                );

            const uniqueEnrollmentIds =
                new Set(enrollmentIds);

            if (
                uniqueEnrollmentIds.size !==
                enrollmentIds.length
            ) {
                ctx.addIssue({
                    code: "custom",
                    path: ["records"],
                    message:
                        "Each enrollment may appear only once in a bulk score request.",
                });
            }
        });

export const updateStudentScoreSchema =
    z.object({
        score: scoreValueSchema,
    });

export const getStudentScoresSchema =
    z.object({
        assessmentId: z.coerce
            .number()
            .int()
            .positive()
            .optional(),

        enrollmentId: z.coerce
            .number()
            .int()
            .positive()
            .optional(),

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
    });
