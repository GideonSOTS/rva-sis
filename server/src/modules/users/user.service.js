/**
 * System User Service
 *
 * Implements business rules for administrator-managed
 * system accounts.
 *
 * All passwords are hashed before persistence and Parent
 * accounts automatically receive a ParentProfile.
 */

import bcrypt from
    "bcrypt";

import {
    createParentUser,
    createUser,
    findUserByEmail,
    findUsers,
} from "./user.repository.js";


// Returns system users matching administrator filters.
export async function getUsersService(
    filters
) {
    const users =
        await findUsers(
            filters
        );

    return {
        users,
    };
}


// Creates a new system account.
export async function createUserService(
    data
) {
    const email =
        data.email
            .trim()
            .toLowerCase();


    const existingUser =
        await findUserByEmail(
            email
        );


    if (
        existingUser
    ) {
        throw new Error(
            "EMAIL_EXISTS"
        );
    }


    const passwordHash =
        await bcrypt.hash(
            data.password,
            10
        );


    if (
        data.role ===
        "PARENT"
    ) {
        return createParentUser({
            name:
                data.name.trim(),

            email,

            passwordHash,

            phone:
                data.phone?.trim(),

            address:
                data.address?.trim(),
        });
    }


    return createUser({
        name:
            data.name.trim(),

        email,

        passwordHash,

        role:
            data.role,
    });
}
