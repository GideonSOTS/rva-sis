/**
 * Parent API
 *
 * Provides frontend access to Parent-related backend endpoints.
 *
 * Current capabilities:
 * - list all registered parents for administrators
 * - view the children linked to a specific parent
 * - load the signed-in parent's profile
 * - update the signed-in parent's profile
 * - load the signed-in parent's children
 */

import {
    apiRequest,
} from "./client.js";


// Returns all registered parent accounts for an administrator.
export async function getParents() {
    return apiRequest(
        "/parents"
    );
}


// Returns all students linked to a specific parent for an administrator.
export async function getParentStudents(
    parentId
) {
    return apiRequest(
        `/parents/${parentId}/students`
    );
}


// Returns the signed-in parent's profile.
export async function getMyParentProfile() {
    return apiRequest(
        "/parents/me/profile"
    );
}


// Updates the signed-in parent's profile.
export async function updateMyParentProfile(
    profileData
) {
    return apiRequest(
        "/parents/me/profile",
        {
            method:
                "PATCH",

            body:
                JSON.stringify(
                    profileData
                ),
        }
    );
}


// Returns all students linked to the signed-in parent.
export async function getMyStudents() {
    return apiRequest(
        "/parents/me/students"
    );
}
