import AppLayout from
    "../../components/layout/AppLayout.jsx";

import {
    useAuth,
} from "../../hooks/useAuth.js";

export default function Dashboard() {
    const { user } =
        useAuth();

    return (
        <AppLayout>
            <section>
                <h2>
                    Dashboard
                </h2>

                <p>
                    Welcome
                    {user?.name
                        ? `, ${user.name}`
                        : ""}
                    .
                </p>

            </section>
        </AppLayout>
    );
}
