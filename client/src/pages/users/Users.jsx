/**
 * System Users Page
 *
 * Gives administrators a central place to view and
 * create RVA SIS user accounts.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import UserForm from
    "../../components/users/UserForm.jsx";

import UserSummary from
    "../../components/users/UserSummary.jsx";

import UserTable from
    "../../components/users/UserTable.jsx";

import {
    createUser,
    getUsers,
} from "../../api/users.api.js";


// Displays the administrator System Users page.
export default function Users() {
    const [
        users,
        setUsers,
    ] = useState([]);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState("");

    const [
        search,
        setSearch,
    ] = useState("");

    const [
        role,
        setRole,
    ] = useState("");

    const [
        showForm,
        setShowForm,
    ] = useState(false);

    const [
        submitting,
        setSubmitting,
    ] = useState(false);


    const filteredUsers =
        useMemo(
            () => {
                const query =
                    search
                        .trim()
                        .toLowerCase();


                return users.filter(
                    (
                        user
                    ) => {
                        const matchesSearch =
                            !query ||
                            user.name
                                .toLowerCase()
                                .includes(
                                    query
                                ) ||
                            user.email
                                .toLowerCase()
                                .includes(
                                    query
                                );


                        const matchesRole =
                            !role ||
                            user.role ===
                                role;


                        return (
                            matchesSearch &&
                            matchesRole
                        );
                    }
                );
            },
            [
                users,
                search,
                role,
            ]
        );


    useEffect(() => {
        let cancelled =
            false;


        // Loads all system accounts when the page opens.
        async function loadUsers() {
            try {
                const response =
                    await getUsers();


                if (
                    cancelled
                ) {
                    return;
                }


                setUsers(
                    response.users ??
                    []
                );
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load system users."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoading(
                        false
                    );
                }
            }
        }


        loadUsers();


        return () => {
            cancelled =
                true;
        };
    }, []);


    // Creates a new account and refreshes the user directory.
    async function handleCreateUser(
        data
    ) {
        setSubmitting(
            true
        );

        setError("");


        try {
            await createUser(
                data
            );


            const response =
                await getUsers();


            setUsers(
                response.users ??
                []
            );


            setShowForm(
                false
            );
        } catch (
            createError
        ) {
            setError(
                createError.message ||
                "Unable to create user."
            );
        } finally {
            setSubmitting(
                false
            );
        }
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-slate-100/80 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                                System Users
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Manage administrator, teacher and parent accounts.
                            </p>
                        </div>


                        {!showForm && (
                            <button
                                type="button"
                                onClick={() =>
                                    setShowForm(
                                        true
                                    )
                                }
                                className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-900"
                            >
                                + Add User
                            </button>
                        )}
                    </header>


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


                    <UserSummary
                        users={
                            users
                        }
                    />


                    {showForm && (
                        <UserForm
                            onSubmit={
                                handleCreateUser
                            }
                            onCancel={() =>
                                setShowForm(
                                    false
                                )
                            }
                            submitting={
                                submitting
                            }
                        />
                    )}


                    <section className="rounded-2xl border border-slate-200 bg-white/80 p-4">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="user-search"
                                    className="sr-only"
                                >
                                    Search users
                                </label>

                                <input
                                    id="user-search"
                                    type="search"
                                    value={
                                        search
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setSearch(
                                            event
                                                .target
                                                .value
                                        )
                                    }
                                    placeholder="Search name or email..."
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                                />
                            </div>


                            <div>
                                <label
                                    htmlFor="role-filter"
                                    className="sr-only"
                                >
                                    Filter role
                                </label>

                                <select
                                    id="role-filter"
                                    value={
                                        role
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setRole(
                                            event
                                                .target
                                                .value
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                                >
                                    <option value="">
                                        All roles
                                    </option>

                                    <option value="ADMIN">
                                        Administrators
                                    </option>

                                    <option value="TEACHER">
                                        Teachers
                                    </option>

                                    <option value="PARENT">
                                        Parents
                                    </option>
                                </select>
                            </div>
                        </div>
                    </section>


                    <UserTable
                        users={
                            filteredUsers
                        }
                        loading={
                            loading
                        }
                    />
                </div>
            </main>
        </AppLayout>
    );
}
