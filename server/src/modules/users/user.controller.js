/**
 * System User Controller
 *
 * Handles administrator requests for listing and creating
 * system user accounts.
 */

import {
    createUserService,
    getUsersService,
} from "./user.service.js";

import {
    createUserSchema,
    listUsersSchema,
} from "./user.validation.js";


// Returns all system users visible to an administrator.
export async function getUsers(
    req,
    res
) {
    const validationResult =
        listUsersSchema
            .safeParse(
                req.query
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
        const result =
            await getUsersService(
                validationResult.data
            );


        return res
            .status(200)
            .json(
                result
            );
    } catch (
        error
    ) {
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


// Creates a new Admin, Teacher, or Parent account.
export async function createUserAccount(
    req,
    res
) {
    const validationResult =
        createUserSchema
            .safeParse(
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
