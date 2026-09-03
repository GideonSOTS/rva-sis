/**
 * Students Management Page
 *
 * Manages permanent Student records.
 *
 * Responsibilities:
 * - search Students
 * - filter by status
 * - create Student
 * - edit Student
 * - archive Student
 * - paginate Student records
 *
 * Class placement is intentionally not managed here.
 * Academic Year, Term and Class placement belong to Enrollment.
 */

import {
    useEffect,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import StudentForm from
    "../../components/students/StudentForm.jsx";

import StudentSummary from
    "../../components/students/StudentSummary.jsx";

import StudentTable from
    "../../components/students/StudentTable.jsx";

import {
    archiveStudent,
    createStudent,
    getStudents,
    updateStudent,
} from "../../api/students.api.js";

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Coordinates Student list filtering, pagination and CRUD operations.
export default function Students() {
    const {
        user,
    } = useAuth();

    const canManage =
        user?.role ===
        "ADMIN";

    const [
        students,
        setStudents,
    ] = useState([]);

    const [
        searchInput,
        setSearchInput,
    ] = useState("");

    const [
        search,
        setSearch,
    ] = useState("");

    const [
        status,
        setStatus,
    ] = useState("");

    const [
        page,
        setPage,
    ] = useState(1);

    const [
        limit,
        setLimit,
    ] = useState(10);

    const [
        pagination,
        setPagination,
    ] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
    });

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        showForm,
        setShowForm,
    ] = useState(false);

    const [
        editingStudent,
        setEditingStudent,
    ] = useState(null);

    const [
        submitting,
        setSubmitting,
    ] = useState(false);

    const [
        busyId,
        setBusyId,
    ] = useState(null);

    const [
        error,
        setError,
    ] = useState("");

    const [
        success,
        setSuccess,
    ] = useState("");


    useEffect(() => {
        let cancelled =
            false;

        // Loads the current filtered and paginated Student collection.
        async function loadStudents() {
            try {
                setLoading(
                    true
                );

                const response =
                    await getStudents({
                        page,
                        limit,
                        search,
                        status,
                    });

                if (
                    cancelled
                ) {
                    return;
                }

                setStudents(
                    response.students ??
                    []
                );

                setPagination(
                    response.pagination ?? {
                        page,
                        limit,
                        total: 0,
                        totalPages: 1,
                    }
                );
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setStudents([]);

                    setError(
                        loadError.message ||
                        "Unable to load Students."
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

        loadStudents();

        return () => {
            cancelled = true;
        };
    }, [
        page,
        limit,
        search,
        status,
    ]);


    // Reloads the current Student page after a mutation.
    async function reloadStudents() {
        const response =
            await getStudents({
                page,
                limit,
                search,
                status,
            });

        setStudents(
            response.students ??
            []
        );

        setPagination(
            response.pagination
        );
    }


    // Submits the explicit search term instead of querying on every keystroke.
    function handleSearchSubmit(
        event
    ) {
        event.preventDefault();

        setPage(
            1
        );

        setSearch(
            searchInput.trim()
        );

        setShowForm(
            false
        );

        setEditingStudent(
            null
        );
    }


    // Clears the active Student search.
    function handleClearSearch() {
        setSearchInput("");
        setSearch("");
        setPage(1);
    }


    // Changes the Student status filter and returns pagination to page one.
    function handleStatusChange(
        event
    ) {
        setStatus(
            event.target.value
        );

        setPage(
            1
        );

        setShowForm(
            false
        );

        setEditingStudent(
            null
        );
    }


    // Changes the number of Student records displayed per page.
    function handleLimitChange(
        event
    ) {
        setLimit(
            Number(
                event.target.value
            )
        );

        setPage(
            1
        );
    }


    // Opens an empty Student form.
    function handleAdd() {
        setEditingStudent(
            null
        );

        setShowForm(
            true
        );

        setError("");
        setSuccess("");
    }


    // Opens the selected Student inside the edit form.
    function handleEdit(
        student
    ) {
        setEditingStudent(
            student
        );

        setShowForm(
            true
        );

        setError("");
        setSuccess("");
    }


    // Closes the Student create/edit form.
    function handleCancelForm() {
        setShowForm(
            false
        );

        setEditingStudent(
            null
        );
    }


    // Creates a new Student or updates an existing Student.
    async function handleSubmit(
        data
    ) {
        try {
            setSubmitting(
                true
            );

            setError("");
            setSuccess("");

            let response;

            if (
                editingStudent
            ) {
                response =
                    await updateStudent(
                        editingStudent.id,
                        data
                    );
            } else {
                response =
                    await createStudent(
                        data
                    );
            }

            setSuccess(
                response.message ||
                (
                    editingStudent
                        ? "Student updated successfully."
                        : "Student created successfully."
                )
            );

            setShowForm(
                false
            );

            setEditingStudent(
                null
            );

            /*
             * A newly-created Student should appear immediately
             * because the repository orders by newest first.
             */
            if (
                !editingStudent &&
                page !== 1
            ) {
                setPage(
                    1
                );

                return;
            }

            await reloadStudents();
        } catch (
            saveError
        ) {
            setError(
                saveError.message ||
                "Unable to save Student."
            );
        } finally {
            setSubmitting(
                false
            );
        }
    }


    // Archives a Student while preserving historical academic records.
    async function handleArchive(
        student
    ) {
        const fullName =
            [
                student.firstName,
                student.middleName,
                student.lastName,
            ]
                .filter(Boolean)
                .join(" ");

        const confirmed =
            window.confirm(
                `Archive ${fullName}? Historical Enrollment, Attendance and Score records will remain available.`
            );

        if (
            !confirmed
        ) {
            return;
        }

        try {
            setBusyId(
                student.id
            );

            setError("");
            setSuccess("");

            const response =
                await archiveStudent(
                    student.id
                );

            setSuccess(
                response.message ||
                "Student archived successfully."
            );

            /*
             * If the current page becomes empty after archiving,
             * return to the preceding page instead of showing
             * an unnecessary empty page.
             */
            if (
                students.length ===
                    1 &&
                page >
                    1
            ) {
                setPage(
                    page -
                    1
                );

                return;
            }

            await reloadStudents();
        } catch (
            archiveError
        ) {
            setError(
                archiveError.message ||
                "Unable to archive Student."
            );
        } finally {
            setBusyId(
                null
            );
        }
    }


    // Moves pagination to the previous available Student page.
    function goToPreviousPage() {
        setPage(
            (currentPage) =>
                Math.max(
                    1,
                    currentPage -
                        1
                )
        );
    }


    // Moves pagination to the next available Student page.
    function goToNextPage() {
        setPage(
            (currentPage) =>
                Math.min(
                    pagination.totalPages,
                    currentPage +
                        1
                )
        );
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Students
                            </h1>

                            <p className="mt-1 text-sm text-gray-600">
                                Manage permanent Student profiles and admission information.
                            </p>
                        </div>

                        {canManage &&
                            !showForm && (
                                <button
                                    type="button"
                                    onClick={
                                        handleAdd
                                    }
                                    className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white"
                                >
                                    + Add Student
                                </button>
                            )}
                    </header>

                    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
                            <form
                                onSubmit={
                                    handleSearchSubmit
                                }
                                className="flex-1"
                            >
                                <label
                                    htmlFor="studentSearch"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Search Students
                                </label>

                                <div className="flex gap-2">
                                    <input
                                        id="studentSearch"
                                        type="search"
                                        value={
                                            searchInput
                                        }
                                        onChange={
                                            (event) =>
                                                setSearchInput(
                                                    event.target.value
                                                )
                                        }
                                        placeholder="Name or admission number"
                                        className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2.5"
                                    />

                                    <button
                                        type="submit"
                                        className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium"
                                    >
                                        Search
                                    </button>

                                    {search && (
                                        <button
                                            type="button"
                                            onClick={
                                                handleClearSearch
                                            }
                                            className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium"
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                            </form>

                            <div className="lg:w-48">
                                <label
                                    htmlFor="studentStatus"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Status
                                </label>

                                <select
                                    id="studentStatus"
                                    value={
                                        status
                                    }
                                    onChange={
                                        handleStatusChange
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                                >
                                    <option value="">
                                        Active Students
                                    </option>

                                    <option value="ACTIVE">
                                        Active
                                    </option>

                                    <option value="ARCHIVED">
                                        Archived
                                    </option>
                                </select>
                            </div>

                            <div className="lg:w-36">
                                <label
                                    htmlFor="studentLimit"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Per Page
                                </label>

                                <select
                                    id="studentLimit"
                                    value={
                                        limit
                                    }
                                    onChange={
                                        handleLimitChange
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                                >
                                    <option value="10">
                                        10
                                    </option>

                                    <option value="25">
                                        25
                                    </option>

                                    <option value="50">
                                        50
                                    </option>

                                    <option value="100">
                                        100
                                    </option>
                                </select>
                            </div>
                        </div>
                    </section>

                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {
                                error
                            }
                        </div>
                    )}

                    {success && (
                        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                            {
                                success
                            }
                        </div>
                    )}

                    <StudentSummary
                        pagination={
                            pagination
                        }
                        students={
                            students
                        }
                    />

                    {showForm &&
                        canManage && (
                            <StudentForm
                                key={
                                    editingStudent?.id ??
                                    "new-student"
                                }
                                student={
                                    editingStudent
                                }
                                submitting={
                                    submitting
                                }
                                onSubmit={
                                    handleSubmit
                                }
                                onCancel={
                                    handleCancelForm
                                }
                            />
                        )}

                    {loading ? (
                        <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                            Loading Students...
                        </div>
                    ) : (
                        <StudentTable
                            students={
                                students
                            }
                            canManage={
                                canManage
                            }
                            busyId={
                                busyId
                            }
                            onEdit={
                                handleEdit
                            }
                            onArchive={
                                handleArchive
                            }
                        />
                    )}

                    {!loading &&
                        pagination.totalPages >
                            1 && (
                            <section className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-gray-600">
                                    Page{" "}
                                    <strong>
                                        {
                                            pagination.page
                                        }
                                    </strong>
                                    {" "}of{" "}
                                    <strong>
                                        {
                                            pagination.totalPages
                                        }
                                    </strong>
                                    {" • "}
                                    {
                                        pagination.total
                                    }{" "}
                                    Students
                                </p>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={
                                            goToPreviousPage
                                        }
                                        disabled={
                                            page <=
                                            1
                                        }
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium disabled:opacity-40"
                                    >
                                        Previous
                                    </button>

                                    <button
                                        type="button"
                                        onClick={
                                            goToNextPage
                                        }
                                        disabled={
                                            page >=
                                            pagination.totalPages
                                        }
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium disabled:opacity-40"
                                    >
                                        Next
                                    </button>
                                </div>
                            </section>
                        )}
                </div>
            </main>
        </AppLayout>
    );
}
