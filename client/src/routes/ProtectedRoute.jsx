import {
    Navigate,
} from "react-router-dom";

import {
    useAuth,
} from "../hooks/useAuth.js";

export default function ProtectedRoute({
    children,
    roles,
}) {
    const {
        user,
        isAuthenticated,
        loading,
    } = useAuth();

    if (loading) {
        return (
            <main>
                <p>
                    Checking authentication...
                </p>
            </main>
        );
    }

    if (!isAuthenticated) {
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
                to="/dashboard"
                replace
            />
        );
    }

    return children;
}
