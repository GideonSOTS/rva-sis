/**
 * System User Form
 *
 * Allows an administrator to create Admin, Teacher,
 * and Parent accounts.
 *
 * Parent contact fields are displayed only when the
 * selected role is PARENT.
 */

import {
    useState,
} from "react";


const INITIAL_FORM = {
    name:
        "",

    email:
        "",

    password:
        "",

    confirmPassword:
        "",

    role:
        "TEACHER",

    phone:
        "",

    address:
        "",
};


// Displays the administrator Create User form.
export default function UserForm({
    onSubmit,
    onCancel,
    submitting,
}) {
    const [
        form,
        setForm,
    ] = useState(
        INITIAL_FORM
    );

    const [
        error,
        setError,
    ] = useState("");


    // Updates a single form field.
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


    // Validates and submits the new user account.
    function handleSubmit(
        event
    ) {
        event.preventDefault();


        if (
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

            password:
                form.password,

            role:
                form.role,
        };


        if (
            form.role ===
            "PARENT"
        ) {
            payload.phone =
                form.phone.trim();

            payload.address =
                form.address.trim();
        }


        setError("");

        onSubmit(
            payload
        );
    }


    return (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    Add System User
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Create a new administrator, teacher, or parent account.
                </p>
            </div>


            <form
                onSubmit={
                    handleSubmit
                }
                className="space-y-5 p-5 sm:p-6"
            >
                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {
                            error
                        }
                    </div>
                )}


                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="user-name"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Full Name
                        </label>

                        <input
                            id="user-name"
                            name="name"
                            value={
                                form.name
                            }
                            onChange={
                                handleChange
                            }
                            required
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>


                    <div>
                        <label
                            htmlFor="user-email"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Email Address
                        </label>

                        <input
                            id="user-email"
                            name="email"
                            type="email"
                            value={
                                form.email
                            }
                            onChange={
                                handleChange
                            }
                            required
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>


                    <div>
                        <label
                            htmlFor="user-role"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            System Role
                        </label>

                        <select
                            id="user-role"
                            name="role"
                            value={
                                form.role
                            }
                            onChange={
                                handleChange
                            }
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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


                    <div />


                    <div>
                        <label
                            htmlFor="user-password"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Password
                        </label>

                        <input
                            id="user-password"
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
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>


                    <div>
                        <label
                            htmlFor="confirm-password"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Confirm Password
                        </label>

                        <input
                            id="confirm-password"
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
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />
                    </div>
                </div>


                {form.role ===
                    "PARENT" && (
                    <div className="grid gap-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-2">
                        <div>
                            <label
                                htmlFor="user-phone"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Phone Number
                            </label>

                            <input
                                id="user-phone"
                                name="phone"
                                value={
                                    form.phone
                                }
                                onChange={
                                    handleChange
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                            />
                        </div>


                        <div>
                            <label
                                htmlFor="user-address"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Address
                            </label>

                            <input
                                id="user-address"
                                name="address"
                                value={
                                    form.address
                                }
                                onChange={
                                    handleChange
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                            />
                        </div>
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
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={
                            submitting
                        }
                        className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-60"
                    >
                        {submitting
                            ? "Creating..."
                            : "Create User"}
                    </button>
                </div>
            </form>
        </section>
    );
}
