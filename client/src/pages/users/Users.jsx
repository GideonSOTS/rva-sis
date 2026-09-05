/**
 * System Users Page
 *
 * Gives administrators a central account-management workspace.
 *
 * Administrators can:
 * - View all system users
 * - Search users
 * - Filter users by role
 * - Create accounts
 * - Edit account information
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
    updateUser,
} from "../../api/users.api.js";


// Displays the administrator System Users workspace.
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
        success,
        setSuccess,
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
        formMode,
        setFormMode,
    ] = useState(null);

    const [
        selectedUser,
        setSelectedUser,
    ] = useState(null);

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
                        const searchablePhone =
                            user.phone ||
                            user.parentProfile?.phone ||
                            "";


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
                                ) ||
                            searchablePhone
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


    // Loads the current system-user directory from the API.
    async function loadUsers() {
        const response =
            await getUsers();


        setUsers(
            response.users ??
            []
        );
    }


    useEffect(() => {
        let cancelled =
            false;


        // Performs the initial account-directory load.
        async function initializeUsers() {
            try {
                const response =
                    await getUsers();


                if (cancelled) {
                    return;
                }


                setUsers(
                    response.users ??
                    []
                );
            } catch (
                loadError
            ) {
                if (!cancelled) {
                    setError(
                        loadError.message ||
                        "Unable to load system users."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(
                        false
                    );
                }
            }
        }


        initializeUsers();


        return () => {
            cancelled =
                true;
        };
    }, []);


    // Opens the Create User form.
    function handleOpenCreate() {
        setSelectedUser(
            null
        );

        setFormMode(
            "create"
        );

        setError("");

        setSuccess("");
    }


    // Opens the Edit User form for the selected account.
    function handleOpenEdit(
        user
    ) {
        setSelectedUser(
            user
        );

        setFormMode(
            "edit"
        );

        setError("");

        setSuccess("");
    }


    // Closes the currently open user form.
    function handleCloseForm() {
        setSelectedUser(
            null
        );

        setFormMode(
            null
        );
    }


    // Creates a new system account and refreshes the directory.
    async function handleCreateUser(
        data
    ) {
        setSubmitting(
            true
        );

        setError("");

        setSuccess("");


        try {
            await createUser(
                data
            );


            await loadUsers();


            setSelectedUser(
                null
            );

            setFormMode(
                null
            );

            setSuccess(
                "User account created successfully."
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


    // Saves changes to an existing system account and refreshes the directory.
    async function handleUpdateUser(
        data
    ) {
        if (!selectedUser) {
            return;
        }


        setSubmitting(
            true
        );

        setError("");

        setSuccess("");


        try {
            await updateUser(
                selectedUser.id,
                data
            );


            await loadUsers();


            setSelectedUser(
                null
            );

            setFormMode(
                null
            );

            setSuccess(
                "User information updated successfully."
            );
        } catch (
            updateError
        ) {
            setError(
                updateError.message ||
                "Unable to update user."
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


                        {!formMode && (
                            <button
                                type="button"
                                onClick={
                                    handleOpenCreate
                                }
                                className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900"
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


                    {success && (
                        <div
                            role="status"
                            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                        >
                            {
                                success
                            }
                        </div>
                    )}


                    <UserSummary
                        users={
                            users
                        }
                    />


                    {formMode ===
                        "create" && (
                        <UserForm
                            key="create-system-user"
                            onSubmit={
                                handleCreateUser
                            }
                            onCancel={
                                handleCloseForm
                            }
                            submitting={
                                submitting
                            }
                        />
                    )}


                    {formMode ===
                        "edit" &&
                        selectedUser && (
                        <UserForm
                            key={
                                `edit-system-user-${selectedUser.id}`
                            }
                            user={
                                selectedUser
                            }
                            onSubmit={
                                handleUpdateUser
                            }
                            onCancel={
                                handleCloseForm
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
                                    htmlFor="system-user-search"
                                    className="sr-only"
                                >
                                    Search users
                                </label>

                                <input
                                    id="system-user-search"
                                    type="search"
                                    value={
                                        search
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setSearch(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Search name, email or phone..."
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                                />
                            </div>


                            <div>
                                <label
                                    htmlFor="system-user-role-filter"
                                    className="sr-only"
                                >
                                    Filter role
                                </label>

                                <select
                                    id="system-user-role-filter"
                                    value={
                                        role
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setRole(
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                        onEdit={
                            handleOpenEdit
                        }
                    />
                </div>
            </main>
        </AppLayout>
    );
}
