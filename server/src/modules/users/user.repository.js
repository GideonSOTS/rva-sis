/**
 * System User Repository
 *
 * Contains database operations used by the administrator
 * System Users module.
 *
 * Password hashes are intentionally excluded from every
 * user-list response.
 */

import prisma from
    "../../lib/prisma.js";


// Finds a user by email for duplicate-account checking.
export async function findUserByEmail(
    email
) {
    return prisma.user.findUnique({
        where: {
            email,
        },
    });
}


// Returns system users using optional search and role filters.
export async function findUsers({
    search,
    role,
}) {
    const where = {};


    if (
        role
    ) {
        where.role =
            role;
    }


    if (
        search
    ) {
        where.OR = [
            {
                name: {
                    contains:
                        search,
                },
            },

            {
                email: {
                    contains:
                        search,
                },
            },
        ];
    }


    return prisma.user.findMany({
        where,

        select: {
            id:
                true,

            name:
                true,

            email:
                true,

            role:
                true,

            createdAt:
                true,

            updatedAt:
                true,

            parentProfile: {
                select: {
                    phone:
                        true,

                    address:
                        true,
                },
            },
        },

        orderBy: [
            {
                role:
                    "asc",
            },

            {
                name:
                    "asc",
            },
        ],
    });
}


// Creates a normal Admin or Teacher user.
export async function createUser(
    data
) {
    return prisma.user.create({
        data,

        select: {
            id:
                true,

            name:
                true,

            email:
                true,

            role:
                true,

            createdAt:
                true,
        },
    });
}


// Creates a Parent user and ParentProfile atomically.
export async function createParentUser(
    {
        name,
        email,
        passwordHash,
        phone,
        address,
    }
) {
    return prisma.$transaction(
        async (
            transaction
        ) => {
            const user =
                await transaction
                    .user
                    .create({
                        data: {
                            name,
                            email,
                            passwordHash,

                            role:
                                "PARENT",
                        },

                        select: {
                            id:
                                true,

                            name:
                                true,

                            email:
                                true,

                            role:
                                true,

                            createdAt:
                                true,
                        },
                    });


            const parentProfile =
                await transaction
                    .parentProfile
                    .create({
                        data: {
                            userId:
                                user.id,

                            phone:
                                phone ||
                                null,

                            address:
                                address ||
                                null,
                        },

                        select: {
                            phone:
                                true,

                            address:
                                true,
                        },
                    });


            return {
                ...user,

                parentProfile,
            };
        }
    );
}
