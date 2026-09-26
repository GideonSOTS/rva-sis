/**
 * Authentication Controller
 *
 * Handles:
 * - authentication health checks
 * - protected system-user creation
 * - public Parent registration
 * - login
 * - logout
 *
 * Authentication cookies automatically use secure HTTPS mode
 * when NODE_ENV=production while remaining compatible with
 * local HTTP/hotspot development.
 */

import {
    checkAuthService,
    registerUserService,
    registerParentService,
    loginUserService,
} from "./auth.service.js";

import {
    registerSchema,
    registerParentSchema,
    loginSchema,
} from "./auth.validation.js";


const isProduction =
    process.env.NODE_ENV ===
    "production";


// Central cookie configuration prevents login/logout settings
// from drifting apart.
const authenticationCookieOptions = {
    httpOnly:
        true,

    sameSite:
        "lax",

    secure:
        isProduction,

    path:
        "/",
};


// Returns authentication module status.
export async function checkAuth(
    req,
    res
) {
    const response =
        await checkAuthService();

    return res
        .status(200)
        .json(
            response
        );
}


// Creates a system user account.
// Access is restricted to ADMIN by auth.route.js.
export async function registerUser(
    req,
    res
) {
    const validationResult =
        registerSchema.safeParse(
            req.body
        );

    if (
        !validationResult.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult
                        .error
                        .flatten(),
            });
    }


    try {
        const user =
            await registerUserService(
                validationResult.data
            );

        return res
            .status(201)
            .json(
                user
            );
    } catch (
        error
    ) {
        if (
            error.message ===
            "EMAIL_EXISTS"
        ) {
            return res
                .status(409)
                .json({
                    message:
                        "Email already exists.",
                });
        }

        console.error(
            error
        );

        return res
            .status(500)
            .json({
                message:
                    "Internal server error.",
            });
    }
}


// Creates a Parent User and ParentProfile through public registration.
export async function registerParent(
    req,
    res
) {
    const validationResult =
        registerParentSchema.safeParse(
            req.body
        );

    if (
        !validationResult.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Please check the information provided.",

                errors:
                    validationResult
                        .error
                        .flatten(),
            });
    }


    try {
        const parent =
            await registerParentService(
                validationResult.data
            );

        return res
            .status(201)
            .json({
                message:
                    "Parent account created successfully.",

                parent,
            });
    } catch (
        error
    ) {
        if (
            error.message ===
            "EMAIL_EXISTS"
        ) {
            return res
                .status(409)
                .json({
                    message:
                        "An account already exists with this email address.",
                });
        }

        console.error(
            error
        );

        return res
            .status(500)
            .json({
                message:
                    "Internal server error.",
            });
    }
}


// Authenticates a user and writes the access-token cookie.
export async function loginUser(
    req,
    res
) {
    const validationResult =
        loginSchema.safeParse(
            req.body
        );

    if (
        !validationResult.success
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult
                        .error
                        .flatten(),
            });
    }


    try {
        const {
            token,
            user,
        } =
            await loginUserService(
                validationResult.data
            );

        res.cookie(
            "accessToken",
            token,
            {
                ...authenticationCookieOptions,

                maxAge:
                    24 *
                    60 *
                    60 *
                    1000,
            }
        );

        return res
            .status(200)
            .json({
                message:
                    "Login successful.",

                user,
            });
    } catch (
        error
    ) {
        if (
            error.message ===
            "INVALID_CREDENTIALS"
        ) {
            return res
                .status(401)
                .json({
                    message:
                        "Invalid email or password.",
                });
        }

        console.error(
            error
        );

        return res
            .status(500)
            .json({
                message:
                    "Internal server error.",
            });
    }
}


// Clears the authentication cookie and ends the session.
export async function logoutUser(
    req,
    res
) {
    res.clearCookie(
        "accessToken",
        authenticationCookieOptions
    );

    return res
        .status(200)
        .json({
            message:
                "Logout successful.",
        });
}