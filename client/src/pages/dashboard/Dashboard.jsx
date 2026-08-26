import {
    useAuth
} from "../../hooks/useAuth.js";

export default function Dashboard() {
    const { user } = useAuth();

    return (
        <main>
            <h1>
                Royal Vision Academy SIS
            </h1>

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
        </main>
    );
}
