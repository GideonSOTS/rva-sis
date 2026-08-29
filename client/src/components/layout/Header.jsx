import {
    useNavigate,
} from "react-router-dom";

import {
    useAuth,
} from "../../hooks/useAuth.js";

export default function Header() {
    const {
        user,
        logout,
    } = useAuth();

    const navigate =
        useNavigate();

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
        <header>
            <div>
                <h1>
                    Royal Vision Academy SIS
                </h1>
            </div>

            <div>
                <strong>
                    {user?.name}
                </strong>

                <span>
                    {user?.role}
                </span>

                <button
                    type="button"
                    onClick={
                        handleLogout
                    }
                >
                    Logout
                </button>
            </div>
        </header>
    );
}
