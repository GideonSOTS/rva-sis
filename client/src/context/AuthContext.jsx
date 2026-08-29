import {
    useEffect,
    useState,
} from "react";

import {
    apiRequest,
} from "../api/client.js";

import {
    AuthContext,
} from "./authContext.js";

export function AuthProvider({
    children,
}) {
    const [user, setUser] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        async function restoreSession() {
            try {
                const authenticatedUser =
                    await apiRequest(
                        "/auth/me"
                    );

                setUser(
                    authenticatedUser
                );
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        restoreSession();
    }, []);

    function login(
        authenticatedUser
    ) {
        setUser(
            authenticatedUser
        );
    }

    async function logout() {
    try {
        await apiRequest(
            "/auth/logout",
            {
                method: "POST",
            }
        );
    } finally {
        setUser(null);
    }
}


    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAuthenticated:
                    Boolean(user),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}