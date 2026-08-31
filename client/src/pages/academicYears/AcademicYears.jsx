/**
 * Academic Years Management Page
 *
 * This is the administrator's main workspace for school sessions.
 *
 * It supports:
 * - viewing all Academic Years
 * - identifying the current session
 * - creating new sessions
 * - editing dates and names
 * - making a session current
 * - archiving completed sessions
 * - restoring archived sessions
 */

import {
    useEffect,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import AcademicYearForm from
    "../../components/academic-years/AcademicYearForm.jsx";

import AcademicYearSummary from
    "../../components/academic-years/AcademicYearSummary.jsx";

import AcademicYearTable from
    "../../components/academic-years/AcademicYearTable.jsx";

import {
    changeAcademicYearStatus,
    createAcademicYear,
    getAcademicYears,
    makeAcademicYearCurrent,
    updateAcademicYear,
} from "../../api/academicYears.api.js";


// Coordinates Academic Year API operations and administrator interface state.
export default function AcademicYears() {
    const [
        academicYears,
        setAcademicYears,
    ] = useState([]);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        showForm,
        setShowForm,
    ] = useState(false);

    const [
        editingYear,
        setEditingYear,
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


    // Loads every Academic Year, including archived historical sessions.
    async function loadAcademicYears() {
        try {
            setLoading(true);

            const response =
                await getAcademicYears();

            setAcademicYears(
                response.academicYears ??
                []
            );
        } catch (
            loadError
        ) {
            setError(
                loadError.message ||
                "Unable to load academic years."
            );
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        let cancelled =
            false;

        // Loads Academic Years when this management page first opens.
        async function loadInitialData() {
            try {
                const response =
                    await getAcademicYears();

                if (!cancelled) {
                    setAcademicYears(
                        response.academicYears ??
                        []
                    );
                }
            } catch (
                loadError
            ) {
                if (!cancelled) {
                    setError(
                        loadError.message ||
                        "Unable to load academic years."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadInitialData();

        return () => {
            cancelled = true;
        };
    }, []);


    // Opens an empty form for creating a new Academic Year.
    function handleAdd() {
        setEditingYear(null);
        setShowForm(true);

        setError("");
        setSuccess("");
    }


    // Opens the form populated with one existing Academic Year.
    function handleEdit(
        academicYear
    ) {
        setEditingYear(
            academicYear
        );

        setShowForm(true);

        setError("");
        setSuccess("");
    }


    // Closes the create/edit form and removes temporary editing state.
    function handleCancelForm() {
        setShowForm(false);
        setEditingYear(null);
    }


    // Creates a new Academic Year or saves edits to an existing one.
    async function handleSubmit(
        data
    ) {
        try {
            setSubmitting(true);
            setError("");
            setSuccess("");

            if (editingYear) {
                const response =
                    await updateAcademicYear(
                        editingYear.id,
                        data
                    );

                setSuccess(
                    response.message
                );
            } else {
                const response =
                    await createAcademicYear(
                        data
                    );

                setSuccess(
                    response.message
                );
            }

            setShowForm(false);
            setEditingYear(null);

            await loadAcademicYears();
        } catch (
            saveError
        ) {
            setError(
                saveError.message ||
                "Unable to save academic year."
            );
        } finally {
            setSubmitting(false);
        }
    }


    // Makes one session current after confirming the school-wide context change.
    async function handleMakeCurrent(
        academicYear
    ) {
        const confirmed =
            window.confirm(
                `Make ${academicYear.name} the current academic year?`
            );

        if (!confirmed) {
            return;
        }

        try {
            setBusyId(
                academicYear.id
            );

            setError("");
            setSuccess("");

            const response =
                await makeAcademicYearCurrent(
                    academicYear.id
                );

            setSuccess(
                response.message
            );

            await loadAcademicYears();
        } catch (
            currentError
        ) {
            setError(
                currentError.message ||
                "Unable to change the current academic year."
            );
        } finally {
            setBusyId(null);
        }
    }


    // Archives or restores one historical Academic Year.
    async function handleChangeStatus(
        academicYear,
        status
    ) {
        const action =
            status ===
            "ARCHIVED"
                ? "archive"
                : "restore";

        const confirmed =
            window.confirm(
                `${action === "archive"
                    ? "Archive"
                    : "Restore"} ${academicYear.name}?`
            );

        if (!confirmed) {
            return;
        }

        try {
            setBusyId(
                academicYear.id
            );

            setError("");
            setSuccess("");

            const response =
                await changeAcademicYearStatus(
                    academicYear.id,
                    status
                );

            setSuccess(
                response.message
            );

            await loadAcademicYears();
        } catch (
            statusError
        ) {
            setError(
                statusError.message ||
                `Unable to ${action} academic year.`
            );
        } finally {
            setBusyId(null);
        }
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                Academic Years
                            </h2>

                            <p className="mt-1 text-sm text-gray-600">
                                Manage school sessions and identify the current academic year.
                            </p>
                        </div>

                        {!showForm && (
                            <button
                                type="button"
                                onClick={
                                    handleAdd
                                }
                                className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white"
                            >
                                + Add Academic Year
                            </button>
                        )}
                    </header>

                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
                            {
                                success
                            }
                        </div>
                    )}

                    <AcademicYearSummary
                        academicYears={
                            academicYears
                        }
                    />

                    {showForm && (
    <AcademicYearForm
        key={
            editingYear?.id ??
            "new-academic-year"
        }
        academicYear={
            editingYear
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
                            Loading academic years...
                        </div>
                    ) : (
                        <AcademicYearTable
                            academicYears={
                                academicYears
                            }
                            busyId={
                                busyId
                            }
                            onEdit={
                                handleEdit
                            }
                            onMakeCurrent={
                                handleMakeCurrent
                            }
                            onChangeStatus={
                                handleChangeStatus
                            }
                        />
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
