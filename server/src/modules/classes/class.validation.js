/**
 * Class Validation Module
 *
 * Validates incoming Class data.
 *
 * A Class represents a permanent school structure.
 *
 * Students are connected through Enrollment, not directly.
 * This allows students to move between classes every academic year
 * while preserving history.
 */

import {
    z,
} from "zod";

import {
    CLASS_LEVELS,
    CLASS_NAMES,
    CLASS_STATUS,
} from "./class.constants.js";


export const createClassSchema =
    z.object({

        name:
            z
            .string()
            .trim()
            .min(
                2,
                "Class name is required."
            )
            .max(50),

       level:
    z.enum(
        CLASS_LEVELS
    ),

name:
    z.enum(
        CLASS_NAMES
    ),


    });


export const updateClassSchema =
    z.object({

        name:
            z
            .string()
            .trim()
            .min(2)
            .max(50)
            .optional(),

        level:
    z.enum(
        CLASS_LEVELS
    ),

name:
    z.enum(
        CLASS_NAMES
    )

            .optional(),

    });


export const updateClassStatusSchema =
    z.object({

        status:
            z.enum(
                CLASS_STATUS
            ),

    });
