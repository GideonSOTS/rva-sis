import { z } from "zod";

export const createParentProfileSchema = z.object({
    userId: z.coerce
        .number()
        .int()
        .positive(),

    phone: z
        .string()
        .trim()
        .optional(),

    address: z
        .string()
        .trim()
        .optional(),
});
