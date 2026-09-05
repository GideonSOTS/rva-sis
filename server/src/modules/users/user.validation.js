/**
 * System User Validation
 *
 * Defines validation rules for administrator-managed RVA SIS accounts.
 *
 * Creation supports Admin, Teacher, and Parent accounts.
 * Editing handles normal account information without changing passwords.
 */

import { z } from "zod";


export const createUserSchema =
    z.object({
        name:
            z.string()
                .trim()
                .min(
                    2,
                    "Name must contain at least 2 characters."
                ),

        email:
            z.string()
                .trim()
                .email(
                    "Please provide a valid email address."
                ),

        phone:
            z.string()
                .trim()
                .optional(),

        password:
            z.string()
                .min(
                    8,
                    "Password must be at least 8 characters long."
                ),

        role:
            z.enum([
                "ADMIN",
                "TEACHER",
                "PARENT",
            ]),

        address:
            z.string()
                .trim()
                .optional(),
    });


export const updateUserSchema =
    z.object({
        name:
            z.string()
                .trim()
                .min(
                    2,
                    "Name must contain at least 2 characters."
                ),

        email:
            z.string()
                .trim()
                .email(
                    "Please provide a valid email address."
                ),

        phone:
            z.string()
                .trim()
                .optional(),

        role:
            z.enum([
                "ADMIN",
                "TEACHER",
                "PARENT",
            ]),

        address:
            z.string()
                .trim()
                .optional(),
    });


export const listUsersSchema =
    z.object({
        search:
            z.string()
                .trim()
                .optional(),

        role:
            z.enum([
                "ADMIN",
                "TEACHER",
                "PARENT",
            ])
                .optional(),
    });


export const userIdSchema =
    z.object({
        id:
            z.coerce
                .number()
                .int()
                .positive(),
    });
