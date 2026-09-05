/**
 * System User Controller
 *
 * Handles administrator requests for viewing, creating,
 * and editing RVA SIS system accounts.
 */

import {
    createUserService,
    getUserService,
    getUsersService,
    updateUserService,
} from "./user.service.js";

import {
    createUserSchema,
    listUsersSchema,
    updateUserSchema,
    userIdSchema,
} from "./user.validation.js";


// Returns all system users visible to an administrator.
export async function getUsers(
    req,
    res
) {
    const validationResult =
        listUsersSchema.safeParse(
            req.query
        );


    if (!validationResult.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult.error.flatten(),
            });
    }


    try {
        const result =
            await getUsersService(
                validationResult.data
            );


        return res
            .status(200)
            .json(
                result
            );
    } catch (error) {
        console.error(
            error
        );


        return res
            .status(500)
            .json({
                message:
                    "Unable to load users.",
            });
    }
}


// Returns one system user.
export async function getUser(
    req,
    res
) {
    const parameterValidation =
        userIdSchema.safeParse(
            req.params
        );


    if (!parameterValidation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid user ID.",
            });
    }


    try {
        const result =
            await getUserService(
                parameterValidation.data.id
            );


        return res
            .status(200)
            .json(
                result
            );
    } catch (error) {
        if (
            error.message ===
            "USER_NOT_FOUND"
        ) {
            return res
                .status(404)
                .json({
                    message:
                        "User not found.",
                });
        }


        console.error(
            error
        );


        return res
            .status(500)
            .json({
                message:
                    "Unable to load user.",
            });
    }
}


// Creates a new system user account.
export async function createUserAccount(
    req,
    res
) {
    const validationResult =
        createUserSchema.safeParse(
            req.body
        );


    if (!validationResult.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validationResult.error.flatten(),
            });
    }


    try {
        const user =
            await createUserService(
                validationResult.data
            );


        return res
            .status(201)
            .json({
                message:
                    "User account created successfully.",

                user,
            });
    } catch (error) {
        if (
            error.message ===
            "EMAIL_EXISTS"
        ) {
            return res
                .status(409)
                .json({
                    message:
                        "A user with this email already exists.",
                });
        }


        console.error(
            error
        );


        return res
            .status(500)
            .json({
                message:
                    "Unable to create user account.",
            });
    }
}


// Updates the selected system user's normal account information.
export async function updateUserAccount(
    req,
    res
) {
    const parameterValidation =
        userIdSchema.safeParse(
            req.params
        );


    if (!parameterValidation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid user ID.",
            });
    }


    const bodyValidation =
        updateUserSchema.safeParse(
            req.body
        );


    if (!bodyValidation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    bodyValidation.error.flatten(),
            });
    }


    try {
        const user =
            await updateUserService(
                parameterValidation.data.id,
                bodyValidation.data
            );


        return res
            .status(200)
            .json({
                message:
                    "User information updated successfully.",

                user,
            });
    } catch (error) {
        if (
            error.message ===
            "USER_NOT_FOUND"
        ) {
            return res
                .status(404)
                .json({
                    message:
                        "User not found.",
                });
        }


        if (
            error.message ===
            "EMAIL_EXISTS"
        ) {
            return res
                .status(409)
                .json({
                    message:
                        "A user with this email already exists.",
                });
        }


        console.error(
            error
        );


        return res
            .status(500)
            .json({
                message:
                    "Unable to update user information.",
            });
    }
}
