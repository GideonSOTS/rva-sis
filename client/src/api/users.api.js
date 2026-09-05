/**
 * System Users API
 *
 * Provides administrator access to user-management
 * backend endpoints.
 */

import {
    apiRequest,
} from "./client.js";


// Returns system users using optional filters.
export async function getUsers(
    filters = {}
) {
    const params =
        new URLSearchParams();


    if (
        filters.search
    ) {
        params.set(
            "search",
            filters.search
        );
    }


    if (
        filters.role
    ) {
        params.set(
            "role",
            filters.role
        );
    }


    const query =
        params.toString();


    return apiRequest(
        query
            ? `/users?${query}`
            : "/users"
    );
}


// Creates a new system user account.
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
