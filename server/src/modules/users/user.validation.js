/**
 * System User Validation
 *
 * Defines validation rules for administrator-managed
 * system accounts.
 *
 * Parent-specific contact fields are optional because
 * they are stored in ParentProfile rather than User.
 */

import {
    z,
} from "zod";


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

        phone:
            z.string()
                .trim()
                .optional(),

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
