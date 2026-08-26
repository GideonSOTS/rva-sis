import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import {
    apiRequest,
} from "../../api/client.js";

import {
    useAuth,
} from "../../hooks/useAuth.js";

export default function Login() {
    const navigate =
        useNavigate();

    const { login } =
        useAuth();

    const [form, setForm] =
        useState({
            email: "",
            password: "",
        });

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    function handleChange(event) {
        const {
            name,
            value,
        } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    }

    async function handleSubmit(
        event
    ) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response =
                await apiRequest(
                    "/auth/login",
                    {
                        method: "POST",
                        body: JSON.stringify(
                            form
                        ),
                    }
                );

            login(response.user);

            navigate(
                "/dashboard",
                {
                    replace: true,
                }
            );
        } catch (error) {
            setError(
                error.message ||
                "Unable to sign in."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <h1>
                Royal Vision Academy SIS
            </h1>

            <h2>
                Sign In
            </h2>

            <form
                onSubmit={
                    handleSubmit
                }
            >
                <div>
                    <label htmlFor="email">
                        Email
                    </label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={
                            form.email
                        }
                        onChange={
                            handleChange
                        }
                        autoComplete="email"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">
                        Password
                    </label>

                    <input
                        id="password"
                        name="password"
                        type="password"
                        value={
                            form.password
                        }
                        onChange={
                            handleChange
                        }
                        autoComplete="current-password"
                        required
                    />
                </div>

                {error && (
                    <p role="alert">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Signing in..."
                        : "Sign In"}
                </button>
            </form>
        </main>
    );
}
