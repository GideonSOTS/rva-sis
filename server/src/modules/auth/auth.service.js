/**
 * Authentication Service
 *
 * Handles account registration and login.
 *
 * Parent self-registration creates the User and ParentProfile
 * together in one database transaction while preserving the
 * existing Prisma schema.
 */

import bcrypt from "bcrypt";

import prisma from
    "../../lib/prisma.js";

import {
    generateAccessToken,
} from "../../config/jwt.js";

import {
    findUserByEmail,
} from "./auth.repository.js";


// Returns a basic authentication module health response.
export async function checkAuthService() {
    return {
        message:
            "Authentication module is working",
    };
}


// Creates a system user account.
export async function registerUserService(
    data
) {
    const existingUser =
        await findUserByEmail(
            data.email
        );

    if (
        existingUser
    ) {
        throw new Error(
            "EMAIL_EXISTS"
        );
    }

    const hashedPassword =
        await bcrypt.hash(
            data.password,
            10
        );

    const user =
        await prisma.user.create({
            data: {
                name:
                    data.name,

                email:
                    data.email,

                passwordHash:
                    hashedPassword,

                role:
                    data.role,
            },
        });

    return {
        id:
            user.id,

        name:
            user.name,

        email:
            user.email,

        role:
            user.role,
    };
}


// Creates a parent account and ParentProfile atomically.
export async function registerParentService(
    data
) {
    const existingUser =
        await findUserByEmail(
            data.email
        );

    if (
        existingUser
    ) {
        throw new Error(
            "EMAIL_EXISTS"
        );
    }

    const hashedPassword =
        await bcrypt.hash(
            data.password,
            10
        );

    const parent =
        await prisma.$transaction(
            async (
                tx
            ) => {
                const user =
                    await tx.user.create({
                        data: {
                            name:
                                data.name,

                            email:
                                data.email,

                            passwordHash:
                                hashedPassword,

                            role:
                                "PARENT",
                        },
                    });


                const parentProfile =
                    await tx.parentProfile.create({
                        data: {
                            userId:
                                user.id,

                            phone:
                                data.phone,

                            address:
                                data.address,
                        },
                    });


                return {
                    user,
                    parentProfile,
                };
            }
        );


    return {
        id:
            parent.user.id,

        name:
            parent.user.name,

        email:
            parent.user.email,

        role:
            parent.user.role,

        profile: {
            phone:
                parent.parentProfile.phone,

            address:
                parent.parentProfile.address,
        },
    };
}


// Authenticates a user and generates an access token.
export async function loginUserService(
    data
) {
    const user =
        await findUserByEmail(
            data.email
        );

    if (
        !user
    ) {
        throw new Error(
            "INVALID_CREDENTIALS"
        );
    }

    const passwordMatches =
        await bcrypt.compare(
            data.password,
            user.passwordHash
        );

    if (
        !passwordMatches
    ) {
        throw new Error(
            "INVALID_CREDENTIALS"
        );
    }


    const token =
        generateAccessToken({
            userId:
                user.id,

            role:
                user.role,
        });


    return {
        token,

        user: {
            id:
                user.id,

            name:
                user.name,

            email:
                user.email,

            role:
                user.role,
        },
    };
}
