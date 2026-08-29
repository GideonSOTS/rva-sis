import {
    checkAuthService,
    registerUserService,
    loginUserService
} from "./auth.service.js";

import { 
    registerSchema,
    loginSchema    
} from "./auth.validation.js";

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

export async function loginUser(req, res) {
    const validationResult = loginSchema.safeParse(req.body);

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const { token, user } = await loginUserService(
            validationResult.data
        );

        res.cookie("accessToken", token, {
            httpOnly: true,
            sameSite: "lax",
            secure: false, // change to true in production with HTTPS
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            message: "Login successful.",
            user,
        });
    } catch (error) {
        if (error.message === "INVALID_CREDENTIALS") {
            return res.status(401).json({
                message: "Invalid email or password.",
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Internal server error.",
        });
    }
}
export async function logoutUser(req, res) {
    res.clearCookie("accessToken", {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
    });

    return res.status(200).json({
        message: "Logout successful.",
    });
}
