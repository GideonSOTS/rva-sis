/**
 * Authentication Validation
 *
 * Defines validation rules for authentication operations.
 *
 * Public parent registration is intentionally separate from generic
 * system user creation so parents cannot choose ADMIN or TEACHER roles.
 */

import {
    z,
} from "zod";


// Validates administrator-controlled system account creation.
export const registerSchema =
    z.object({
        name: z
            .string()
            .trim()
            .min(
                2,
                "Name must contain at least 2 characters."
            ),

        email: z
            .string()
            .trim()
            .email(
                "Please provide a valid email address."
            ),

        password: z
            .string()
            .min(
                8,
                "Password must be at least 8 characters long."
            ),

        role: z.enum([
            "ADMIN",
            "TEACHER",
            "PARENT",
        ]),
    });


// Validates public parent registration using only fields supported by the current schema.
export const registerParentSchema =
    z.object({
        name: z
            .string()
            .trim()
            .min(
                3,
                "Please provide the parent's full name."
            ),

        email: z
            .string()
            .trim()
            .email(
                "Please provide a valid email address."
            ),

        phone: z
            .string()
            .trim()
            .min(
                7,
                "Please provide a valid phone number."
            ),

        address: z
            .string()
            .trim()
            .min(
                5,
                "Please provide the parent's residential address."
            ),

        password: z
            .string()
            .min(
                8,
                "Password must be at least 8 characters long."
            ),
    });


// Validates login credentials.
export const loginSchema =
    z.object({
        email: z
            .string()
            .trim()
            .email(
                "Please provide a valid email address."
            ),

        password: z
            .string()
            .min(
                1,
                "Password is required."
            ),
    });
