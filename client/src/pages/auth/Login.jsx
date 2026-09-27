/**
 * RVA SIS Login Page
 *
 * Authenticates users into the Royal Vision Academy
 * School Information System.
 *
 * The page deliberately keeps the interface lightweight:
 * - clear school identity
 * - simple email/password fields
 * - password visibility control
 * - clear authentication errors
 * - obvious loading state
 *
 * Authentication behaviour remains unchanged.
 */

import {
    useState,
} from "react";

import {
    Link,
    useNavigate,
} from "react-router-dom";


import {
    apiRequest,
} from "../../api/client.js";

import {
    useAuth,
} from "../../hooks/useAuth.js";

import rvaLogo from
    "../../assets/home/rva-logo.png";


// Displays and processes the RVA SIS sign-in form.
export default function Login() {
    const navigate =
        useNavigate();

    const {
        login,
    } = useAuth();

    const [
        form,
        setForm,
    ] = useState({
        email: "",
        password: "",
    });

    const [
        showPassword,
        setShowPassword,
    ] = useState(false);

    const [
        loading,
        setLoading,
    ] = useState(false);

    const [
        error,
        setError,
    ] = useState("");


    // Updates the matching login field as the user types.
    function handleChange(
        event
    ) {
        const {
            name,
            value,
        } = event.target;

        setForm(
            (current) => ({
                ...current,
                [name]:
                    value,
            })
        );

        if (
            error
        ) {
            setError("");
        }
    }


    // Toggles visibility of the password without changing its value.
    function togglePasswordVisibility() {
        setShowPassword(
            (current) =>
                !current
        );
    }


   // Authenticates the user and sends them to their role-specific home page.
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
                    method:
                        "POST",

                    body:
                        JSON.stringify(
                            form
                        ),
                }
            );


        const authenticatedUser =
            response.user;


        login(
            authenticatedUser
        );


        const destination =
            authenticatedUser.role ===
            "PARENT"
                ? "/parent-portal"
                : "/dashboard";


        navigate(
            destination,
            {
                replace:
                    true,
            }
        );
    } catch (
        loginError
    ) {
        setError(
            loginError.message ||
            "Unable to sign in. Please check your details and try again."
        );
    } finally {
        setLoading(
            false
        );
    }
}



    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-200/70 px-4 py-8">

            <div className="w-full max-w-md">

                {/* School identity */}
                <div className="mb-6 text-center">
                    <Link
                        to="/"
                            className="mx-auto block w-fit"
>
                                <img
                                src={rvaLogo}
                                alt="Royal Vision Academy"
                            className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                        />
                    </Link>

                    <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-slate-900">
                        Royal Vision Academy
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        School Information System
                    </p>
                </div>


                {/* Login card */}
                <section className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm sm:p-7">

                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-slate-900">
                            Welcome back
                        </h2>

                        <p className="mt-1 text-sm leading-5 text-slate-500">
                            Sign in with your school account to continue.
                        </p>
                    </div>


                    <form
                        onSubmit={
                            handleSubmit
                        }
                        className="space-y-5"
                    >

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Email address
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
                                placeholder="you@example.com"
                                disabled={
                                    loading
                                }
                                required
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100"
                            />
                        </div>


                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={
                                        form.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    disabled={
                                        loading
                                    }
                                    required
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100"
                                />

                                <button
                                    type="button"
                                    onClick={
                                        togglePasswordVisibility
                                    }
                                    disabled={
                                        loading
                                    }
                                    className="absolute inset-y-0 right-0 flex items-center px-4 text-xs font-medium text-slate-500 transition hover:text-slate-800 disabled:cursor-not-allowed"
                                >
                                    {showPassword
                                        ? "Hide"
                                        : "Show"}
                                </button>
                            </div>
                        </div>


                        {/* Authentication error */}
                        {error && (
                            <div
                                role="alert"
                                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm leading-5 text-red-700"
                            >
                                {
                                    error
                                }
                            </div>
                        )}


                        {/* Sign in */}
                        <button
                            type="submit"
                            disabled={
                                loading
                            }
                            className="flex w-full items-center justify-center rounded-xl bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading
                                ? "Signing in..."
                                : "Sign in"}
                        </button>
                        <p className="text-center text-sm text-slate-500">
    Are you a parent or guardian?{" "}

    <Link
        to="/signup"
        className="font-medium text-slate-800 hover:underline"
    >
        Create an account
    </Link>
</p>

                    </form>
                </section>

<Link
    to="/"
    className="inline-flex items-center gap-2 text-sm font-medium text-[#0b2f5b] hover:underline"
>
    ← Back to Home
</Link>
                {/* Simple footer */}
                <p className="mt-5 text-center text-xs text-slate-500">
                    Secure access to Royal Vision Academy SIS
                </p>
            </div>
        </main>
    );
}
