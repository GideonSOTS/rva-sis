/**
 * Parent Sign-Up Page
 *
 * Allows parents and guardians to create an RVA SIS account.
 *
 * Only information supported by the existing database schema is
 * collected:
 * - full name
 * - email
 * - phone
 * - residential address
 * - password
 *
 * Student linking is deliberately excluded from registration and
 * will be handled through a verified Parent–Student relationship.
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

import rvaLogo from
    "../../assets/home/rva-logo.png";

const INITIAL_FORM = {
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
};


// Displays and processes parent account registration.
export default function ParentSignUp() {
    const navigate =
        useNavigate();

    const [
        form,
        setForm,
    ] = useState(
        INITIAL_FORM
    );

    const [
        showPassword,
        setShowPassword,
    ] = useState(
        false
    );

    const [
        loading,
        setLoading,
    ] = useState(
        false
    );

    const [
        error,
        setError,
    ] = useState("");


    // Updates a registration field when the parent types.
    function handleChange(
        event
    ) {
        const {
            name,
            value,
        } =
            event.target;

        setForm(
            (
                current
            ) => ({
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


    // Shows or hides the two password fields.
    function togglePasswordVisibility() {
        setShowPassword(
            (
                current
            ) =>
                !current
        );
    }


    // Validates the form locally and creates the parent account.
    async function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            form.password !==
            form.confirmPassword
        ) {
            setError(
                "The passwords do not match."
            );

            return;
        }

        setError("");
        setLoading(
            true
        );

        try {
            await apiRequest(
                "/auth/register/parent",
                {
                    method:
                        "POST",

                    body:
                        JSON.stringify({
                            name:
                                form.name,

                            email:
                                form.email,

                            phone:
                                form.phone,

                            address:
                                form.address,

                            password:
                                form.password,
                        }),
                }
            );

            navigate(
                "/login",
                {
                    replace:
                        true,

                    state: {
                        parentRegistered:
                            true,
                    },
                }
            );
        } catch (
            registrationError
        ) {
            setError(
                registrationError.message ||
                "Unable to create your parent account."
            );
        } finally {
            setLoading(
                false
            );
        }
    }


    return (
        <main className="min-h-screen bg-slate-200/70 px-4 py-8 sm:py-10">
            <div className="mx-auto w-full max-w-xl">

                {/* School identity */}
                <header className="mb-6 text-center">
    <img
        src={rvaLogo}
        alt="Royal Vision Academy"
        className="mx-auto h-16 w-16 object-contain"
    />

    <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-slate-900">
        Royal Vision Academy
    </h1>

    <p className="mt-1 text-sm text-slate-500">
        Parent Portal
    </p>
</header>


                <section className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm sm:p-7">

                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-slate-900">
                            Create parent account
                        </h2>

                        <p className="mt-1 text-sm leading-6 text-slate-500">
                            Register to access the school's parent portal.
                        </p>
                    </div>


                    <form
                        onSubmit={
                            handleSubmit
                        }
                        className="space-y-5"
                    >

                        {/* Full name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Full name
                            </label>

                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={
                                    form.name
                                }
                                onChange={
                                    handleChange
                                }
                                autoComplete="name"
                                placeholder="Enter your full name"
                                required
                                disabled={
                                    loading
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                            />

                            <p className="mt-1.5 text-xs text-slate-400">
                                Use the name recognized by the school.
                            </p>
                        </div>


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
                                required
                                disabled={
                                    loading
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                            />
                        </div>


                        {/* Phone */}
                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Phone number
                            </label>

                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={
                                    form.phone
                                }
                                onChange={
                                    handleChange
                                }
                                autoComplete="tel"
                                placeholder="080..."
                                required
                                disabled={
                                    loading
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                            />
                        </div>


                        {/* Address */}
                        <div>
                            <label
                                htmlFor="address"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Residential address
                            </label>

                            <textarea
                                id="address"
                                name="address"
                                value={
                                    form.address
                                }
                                onChange={
                                    handleChange
                                }
                                autoComplete="street-address"
                                placeholder="Enter your current home address"
                                rows={3}
                                required
                                disabled={
                                    loading
                                }
                                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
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
                                autoComplete="new-password"
                                minLength={8}
                                required
                                disabled={
                                    loading
                                }
                                placeholder="At least 8 characters"
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                            />
                        </div>


                        {/* Confirm password */}
                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Confirm password
                            </label>

                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                value={
                                    form.confirmPassword
                                }
                                onChange={
                                    handleChange
                                }
                                autoComplete="new-password"
                                minLength={8}
                                required
                                disabled={
                                    loading
                                }
                                placeholder="Enter password again"
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                            />
                        </div>


                        {/* Password visibility */}
                        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                            <input
                                type="checkbox"
                                checked={
                                    showPassword
                                }
                                onChange={
                                    togglePasswordVisibility
                                }
                                disabled={
                                    loading
                                }
                                className="h-4 w-4 rounded border-slate-300"
                            />

                            Show passwords
                        </label>


                        {/* Registration error */}
                        {error && (
                            <div
                                role="alert"
                                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
                            >
                                {
                                    error
                                }
                            </div>
                        )}


                        <button
                            type="submit"
                            disabled={
                                loading
                            }
                            className="flex w-full items-center justify-center rounded-xl bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading
                                ? "Creating account..."
                                : "Create Parent Account"}
                        </button>


                        <p className="text-center text-sm text-slate-500">
                            Already registered?{" "}

                            <Link
                                to="/login"
                                className="font-medium text-slate-800 hover:underline"
                            >
                                Sign in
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
                <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                    Creating an account does not automatically give access to a student's records. Your child will be linked securely through the school.
                </p>
            </div>
        </main>
    );
}
