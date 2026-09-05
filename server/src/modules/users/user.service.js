/**
 * System User Service
 *
 * Implements administrator-level user-account business rules.
 *
 * Password creation is isolated from normal profile editing.
 * Parent contact information is synchronized between User and ParentProfile.
 */

import bcrypt from "bcrypt";

import {
    createParentUser,
    createUser,
    findUserByEmail,
    findUserById,
    findUsers,
    updateParentUser,
    updateRegularUser,
} from "./user.repository.js";


// Returns all system users matching the supplied filters.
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


// Returns one system user.
export async function getUserService(
    id
) {
    const user =
        await findUserById(
            id
        );


    if (!user) {
        throw new Error(
            "USER_NOT_FOUND"
        );
    }


    return {
        user,
    };
}


// Creates a new Admin, Teacher, or Parent account.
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


    if (existingUser) {
        throw new Error(
            "EMAIL_EXISTS"
        );
    }


    const passwordHash =
        await bcrypt.hash(
            data.password,
            10
        );


    const phone =
        data.phone?.trim() ||
        null;


    if (
        data.role ===
        "PARENT"
    ) {
        return createParentUser({
            name:
                data.name.trim(),

            email,

            phone,

            passwordHash,

            address:
                data.address?.trim() ||
                null,
        });
    }


    return createUser({
        name:
            data.name.trim(),

        email,

        phone,

        passwordHash,

        role:
            data.role,
    });
}


// Updates normal user account information.
export async function updateUserService(
    id,
    data
) {
    const currentUser =
        await findUserById(
            id
        );


    if (!currentUser) {
        throw new Error(
            "USER_NOT_FOUND"
        );
    }


    const email =
        data.email
            .trim()
            .toLowerCase();


    const emailOwner =
        await findUserByEmail(
            email
        );


    if (
        emailOwner &&
        emailOwner.id !==
            id
    ) {
        throw new Error(
            "EMAIL_EXISTS"
        );
    }


    const normalizedData = {
        name:
            data.name.trim(),

        email,

        phone:
            data.phone?.trim() ||
            null,

        role:
            data.role,
    };


    if (
        data.role ===
        "PARENT"
    ) {
        return updateParentUser(
            id,
            {
                ...normalizedData,

                address:
                    data.address?.trim() ||
                    null,
            }
        );
    }


    return updateRegularUser(
        id,
        normalizedData
    );
}
