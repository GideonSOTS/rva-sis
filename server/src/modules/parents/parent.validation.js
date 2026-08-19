import { z } from "zod";

export const createParentProfileSchema = z.object({
   
    phone: z
        .string()
        .trim()
        .optional(),

    address: z
        .string()
        .trim()
        .optional(),
});
