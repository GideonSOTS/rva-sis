/**
 * Application Header
 *
 * Displays lightweight account information and logout access.
 *
 * The header deliberately avoids repeating navigation links because
 * primary navigation already belongs to the Sidebar.
 */

import {
    useNavigate,
} from "react-router-dom";

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Returns the best available display name for the current user.
function getDisplayName(
    user
) {
    return (
        user?.name ||
        user?.firstName ||
        "User"
    );
}

// Logs the current user out and returns them to the Login page.
export default function Header() {
    const {
        user,
        logout,
    } = useAuth();

    const navigate =
        useNavigate();


    // Ends the authenticated session.
    async function handleLogout() {
        await logout();

        navigate(
            "/login",
            {
                replace: true,
            }
        );
    }


    return (
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6">

                <div className="lg:hidden">
                    <p className="text-sm font-semibold text-slate-900">
                        RVA SIS
                    </p>
                </div>

                <div className="hidden lg:block">
                    <p className="text-sm text-slate-500">
                        School Information System
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-medium text-slate-800">
                            {
                                getDisplayName(
                                    user
                                )
                            }
                        </p>

                        <p className="text-xs text-slate-500">
                            {
                                user?.role
                            }
                        </p>
                    </div>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
                        {getDisplayName(
                            user
                        )
                            .slice(
                                0,
                                1
                            )
                            .toUpperCase()}
                    </div>

                    <button
                        type="button"
                        onClick={
                            handleLogout
                        }
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
}
