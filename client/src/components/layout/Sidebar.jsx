import {
    NavLink,
} from "react-router-dom";

import {
    useAuth,
} from "../../hooks/useAuth.js";

import {
    navigationItems,
} from "../../config/navigation.js";

export default function Sidebar() {
    const { user } =
        useAuth();

    const visibleItems =
        navigationItems.filter(
            (item) =>
                item.roles.includes(
                    user?.role
                )
        );

    return (
        <aside>
            <div>
                <h2>
                    Royal Vision Academy
                </h2>

                <p>
                    School Information System
                </p>
            </div>

            <nav>
                {visibleItems.map(
                    (item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                        >
                            {item.label}
                        </NavLink>
                    )
                )}
            </nav>
        </aside>
    );
}
