import {
    useAuth,
} from "../../hooks/useAuth.js";

export default function Header() {
    const {
        user,
    } = useAuth();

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
            </div>
        </header>
    );
}
