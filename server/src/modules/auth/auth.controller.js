import {
    checkAuthService,
    registerUserService,
} from "./auth.service.js";

import { registerSchema } from "./auth.validation.js";

export async function checkAuth(req, res) {
    const response = await checkAuthService();

    res.status(200).json(response);
}

export async function registerUser(req, res) {
    const validationResult =
    registerSchema.safeParse(req.body);

if (!validationResult.success) {
    return res.status(400).json({
        message: "Validation failed.",
        errors: validationResult.error.flatten(),
    });
}


    try {
      const user = await registerUserService(validationResult.data);

        return res.status(201).json(user);
    } catch (error) {
        if (error.message === "EMAIL_EXISTS") {
            return res.status(409).json({
                message: "Email already exists.",
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Internal server error.",
        });
    }
}