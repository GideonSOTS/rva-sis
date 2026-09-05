/**
 * System User Repository
 *
 * Contains database operations for administrator-managed system users.
 *
 * Password hashes are never selected for normal user-management responses.
 * Parent profile information is returned only where it is relevant.
 */

import prisma from "../../lib/prisma.js";


// Finds a system user by email for duplicate-email validation.
export async function findUserByEmail(
    email
) {
    return prisma.user.findUnique({
        where: {
            email,
        },
    });
}


// Finds one system user by primary key.
export async function findUserById(
    id
) {
    return prisma.user.findUnique({
        where: {
            id,
        },

        select: {
            id:
                true,

            name:
                true,

            email:
                true,

            phone:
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
    });
}


// Returns system users using optional search and role filters.
export async function findUsers({
    search,
    role,
}) {
    const where = {};


    if (role) {
        where.role =
            role;
    }


    if (search) {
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

            {
                phone: {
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

            phone:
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


// Creates a normal Admin or Teacher account.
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

            phone:
                true,

            role:
                true,

            createdAt:
                true,
        },
    });
}


// Creates a Parent account and matching ParentProfile atomically.
export async function createParentUser({
    name,
    email,
    phone,
    passwordHash,
    address,
}) {
    return prisma.$transaction(
        async (
            transaction
        ) => {
            const user =
                await transaction.user.create({
                    data: {
                        name,
                        email,
                        phone,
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

                        phone:
                            true,

                        role:
                            true,

                        createdAt:
                            true,
                    },
                });


            const parentProfile =
                await transaction.parentProfile.create({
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


// Updates a non-parent system account.
export async function updateRegularUser(
    id,
    data
) {
    return prisma.user.update({
        where: {
            id,
        },

        data,

        select: {
            id:
                true,

            name:
                true,

            email:
                true,

            phone:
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
    });
}


// Updates a system user and ensures ParentProfile exists when role is Parent.
export async function updateParentUser(
    id,
    {
        name,
        email,
        phone,
        role,
        address,
    }
) {
    return prisma.$transaction(
        async (
            transaction
        ) => {
            await transaction.user.update({
                where: {
                    id,
                },

                data: {
                    name,
                    email,
                    phone,
                    role,
                },
            });


            await transaction.parentProfile.upsert({
                where: {
                    userId:
                        id,
                },

                update: {
                    phone:
                        phone ||
                        null,

                    address:
                        address ||
                        null,
                },

                create: {
                    userId:
                        id,

                    phone:
                        phone ||
                        null,

                    address:
                        address ||
                        null,
                },
            });


            return transaction.user.findUnique({
                where: {
                    id,
                },

                select: {
                    id:
                        true,

                    name:
                        true,

                    email:
                        true,

                    phone:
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
            });
        }
    );
}
