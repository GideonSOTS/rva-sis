/**
 * System Users API
 *
 * Provides administrator access to viewing,
 * creating, and editing RVA SIS user accounts.
 */

import {
    apiRequest,
} from "./client.js";


// Returns all system users.
export async function getUsers() {
    return apiRequest(
        "/users"
    );
}


// Returns one system user.
export async function getUser(
    userId
) {
    return apiRequest(
        `/users/${userId}`
    );
}


// Creates a new system account.
export async function createUser(
    userData
) {
    return apiRequest(
        "/users",
        {
            method:
                "POST",

            body:
                JSON.stringify(
                    userData
                ),
        }
    );
}


// Updates normal account information for an existing user.
export async function updateUser(
    userId,
    userData
) {
    return apiRequest(
        `/users/${userId}`,
        {
            method:
                "PATCH",

            body:
                JSON.stringify(
                    userData
                ),
        }
    );
}
