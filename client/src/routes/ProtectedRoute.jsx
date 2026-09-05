/**
 * Protected Route
 *
 * Protects authenticated application routes and optionally
 * restricts them by system role.
 *
 * Unauthorized authenticated users are returned to the correct
 * home page for their own role rather than always being sent
 * back to the administrative Dashboard.
 */

import {
    Navigate,
} from "react-router-dom";

import {
    useAuth,
} from "../hooks/useAuth.js";


// Returns the correct home route for an authenticated role.
function getRoleHome(
    role
) {
    if (
        role ===
        "PARENT"
    ) {
        return "/parent-portal";
    }

    return "/dashboard";
}


// Protects a route from unauthenticated or unauthorized access.
export default function ProtectedRoute({
    children,
    roles,
}) {
    const {
        user,
        isAuthenticated,
        loading,
    } = useAuth();


    if (
        loading
    ) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-100">
                <p className="text-sm text-slate-500">
                    Checking authentication...
                </p>
            </main>
        );
    }


    if (
        !isAuthenticated
    ) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }


    if (
        roles &&
        !roles.includes(
            user?.role
        )
    ) {
        return (
            <Navigate
                to={
                    getRoleHome(
                        user?.role
                    )
                }
                replace
            />
        );
    }


    return children;
}