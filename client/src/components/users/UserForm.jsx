/**
 * System User Form
 *
 * Provides one reusable form for both creating and editing RVA SIS accounts.
 *
 * Password fields appear only during account creation.
 * Parent address is displayed only when the selected role is Parent.
 */

import {
    useState,
} from "react";


const EMPTY_USER = {
    name:
        "",

    email:
        "",

    phone:
        "",

    role:
        "TEACHER",

    address:
        "",

    password:
        "",

    confirmPassword:
        "",
};


// Builds the initial form state from an existing user or blank defaults.
function createInitialForm(
    user
) {
    if (!user) {
        return {
            ...EMPTY_USER,
        };
    }


    return {
        name:
            user.name ||
            "",

        email:
            user.email ||
            "",

        phone:
            user.phone ||
            user.parentProfile?.phone ||
            "",

        role:
            user.role ||
            "TEACHER",

        address:
            user.parentProfile?.address ||
            "",

        password:
            "",

        confirmPassword:
            "",
    };
}


// Displays the Create/Edit System User form.
export default function UserForm({
    user = null,
    onSubmit,
    onCancel,
    submitting,
}) {
    const [
        form,
        setForm,
    ] = useState(
        () =>
            createInitialForm(
                user
            )
    );

    const [
        error,
        setError,
    ] = useState("");


    const editing =
        Boolean(
            user
        );


    // Updates one user-form field.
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
    }


    // Validates form data and passes the normalized payload to the page.
    function handleSubmit(
        event
    ) {
        event.preventDefault();


        if (
            !editing &&
            form.password !==
                form.confirmPassword
        ) {
            setError(
                "Passwords do not match."
            );

            return;
        }


        const payload = {
            name:
                form.name.trim(),

            email:
                form.email.trim(),

            phone:
                form.phone.trim(),

            role:
                form.role,

            address:
                form.role ===
                "PARENT"
                    ? form.address.trim()
                    : "",
        };


        if (!editing) {
            payload.password =
                form.password;
        }


        setError("");

        onSubmit(
            payload
        );
    }


    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    {editing
                        ? "Edit User"
                        : "Add System User"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    {editing
                        ? "Update this user's account information."
                        : "Create a new administrator, teacher or parent account."}
                </p>
            </div>


            <form
                onSubmit={
                    handleSubmit
                }
                className="space-y-5 p-5 sm:p-6"
            >
                {error && (
                    <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                        {
                            error
                        }
                    </div>
                )}


                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="system-user-name"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Full Name
                        </label>

                        <input
                            id="system-user-name"
                            name="name"
                            value={
                                form.name
                            }
                            onChange={
                                handleChange
                            }
                            required
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>


                    <div>
                        <label
                            htmlFor="system-user-email"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Email Address
                        </label>

                        <input
                            id="system-user-email"
                            name="email"
                            type="email"
                            value={
                                form.email
                            }
                            onChange={
                                handleChange
                            }
                            required
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>


                    <div>
                        <label
                            htmlFor="system-user-phone"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Phone Number
                        </label>

                        <input
                            id="system-user-phone"
                            name="phone"
                            type="tel"
                            value={
                                form.phone
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="e.g. 08012345678"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>


                    <div>
                        <label
                            htmlFor="system-user-role"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            System Role
                        </label>

                        <select
                            id="system-user-role"
                            name="role"
                            value={
                                form.role
                            }
                            onChange={
                                handleChange
                            }
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        >
                            <option value="TEACHER">
                                Teacher
                            </option>

                            <option value="PARENT">
                                Parent
                            </option>

                            <option value="ADMIN">
                                Administrator
                            </option>
                        </select>
                    </div>
                </div>


                {form.role ===
                    "PARENT" && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                        <label
                            htmlFor="system-user-address"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Parent Address
                        </label>

                        <textarea
                            id="system-user-address"
                            name="address"
                            rows={3}
                            value={
                                form.address
                            }
                            onChange={
                                handleChange
                            }
                            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>
                )}


                {!editing && (
                    <div className="grid gap-5 border-t border-slate-100 pt-5 md:grid-cols-2">
                        <div>
                            <label
                                htmlFor="system-user-password"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>

                            <input
                                id="system-user-password"
                                name="password"
                                type="password"
                                value={
                                    form.password
                                }
                                onChange={
                                    handleChange
                                }
                                minLength={8}
                                required
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                            />
                        </div>


                        <div>
                            <label
                                htmlFor="system-user-confirm-password"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Confirm Password
                            </label>

                            <input
                                id="system-user-confirm-password"
                                name="confirmPassword"
                                type="password"
                                value={
                                    form.confirmPassword
                                }
                                onChange={
                                    handleChange
                                }
                                minLength={8}
                                required
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                            />
                        </div>
                    </div>
                )}


                {editing && (
                    <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-sm text-blue-700">
                        Password is not changed from this form. Password management will remain a separate account-security action.
                    </div>
                )}


                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={
                            onCancel
                        }
                        disabled={
                            submitting
                        }
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={
                            submitting
                        }
                        className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900 disabled:opacity-60"
                    >
                        {submitting
                            ? editing
                                ? "Saving..."
                                : "Creating..."
                            : editing
                                ? "Save Changes"
                                : "Create User"}
                    </button>
                </div>
            </form>
        </section>
    );
}
