/**
 * Terms Management Page
 *
 * Provides the administrator's complete Term-management workflow.
 *
 * Flow:
 *
 * Academic Year
 *      ↓
 * First / Second / Third Term
 *      ↓
 * Current / Active / Archived state
 *
 * Historical Academic Years remain selectable so previous Terms
 * can still be reviewed without making them active.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import TermForm from
    "../../components/terms/TermForm.jsx";

import TermSummary from
    "../../components/terms/TermSummary.jsx";

import TermTable from
    "../../components/terms/TermTable.jsx";

import {
    getAcademicYears,
} from "../../api/academicYears.api.js";

import {
    changeTermStatus,
    createTerm,
    getTerms,
    makeTermCurrent,
    updateTerm,
} from "../../api/terms.api.js";


// Coordinates Academic Year selection and Term-management API operations.
export default function Terms() {
    const [
        academicYears,
        setAcademicYears,
    ] = useState([]);

    const [
        selectedAcademicYearId,
        setSelectedAcademicYearId,
    ] = useState("");

    const [
        terms,
        setTerms,
    ] = useState([]);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        loadingTerms,
        setLoadingTerms,
    ] = useState(false);

    const [
        showForm,
        setShowForm,
    ] = useState(false);

    const [
        editingTerm,
        setEditingTerm,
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


    const selectedAcademicYear =
        useMemo(
            () =>
                academicYears.find(
                    (year) =>
                        String(
                            year.id
                        ) ===
                        String(
                            selectedAcademicYearId
                        )
                ) ?? null,
            [
                academicYears,
                selectedAcademicYearId,
            ]
        );


    useEffect(() => {
        let cancelled =
            false;

        // Loads all Academic Years and automatically selects the current session.
        async function loadAcademicContext() {
            try {
                const response =
                    await getAcademicYears();

                if (cancelled) {
                    return;
                }

                const years =
                    response.academicYears ??
                    [];

                setAcademicYears(
                    years
                );

                const currentYear =
                    years.find(
                        (year) =>
                            year.isCurrent
                    );

                if (currentYear) {
                    setSelectedAcademicYearId(
                        String(
                            currentYear.id
                        )
                    );
                } else if (
                    years.length >
                    0
                ) {
                    setSelectedAcademicYearId(
                        String(
                            years[0].id
                        )
                    );
                }
            } catch (
                loadError
            ) {
                if (!cancelled) {
                    setError(
                        loadError.message ||
                        "Unable to load Academic Years."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadAcademicContext();

        return () => {
            cancelled = true;
        };
    }, []);


    useEffect(() => {
        if (
            !selectedAcademicYearId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads all Terms belonging to the selected Academic Year.
        async function loadSelectedYearTerms() {
            try {
                setLoadingTerms(
                    true
                );

                const response =
                    await getTerms({
                        academicYearId:
                            selectedAcademicYearId,
                    });

                if (!cancelled) {
                    setTerms(
                        response.terms ??
                        []
                    );
                }
            } catch (
                loadError
            ) {
                if (!cancelled) {
                    setError(
                        loadError.message ||
                        "Unable to load Terms."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoadingTerms(
                        false
                    );
                }
            }
        }

        loadSelectedYearTerms();

        return () => {
            cancelled = true;
        };
    }, [
        selectedAcademicYearId,
    ]);


    // Reloads the Terms belonging to the currently selected Academic Year.
    async function reloadTerms() {
        if (
            !selectedAcademicYearId
        ) {
            return;
        }

        const response =
            await getTerms({
                academicYearId:
                    selectedAcademicYearId,
            });

        setTerms(
            response.terms ??
            []
        );
    }


    // Changes the Academic Year being managed and resets temporary form state.
    function handleAcademicYearChange(
        event
    ) {
        setSelectedAcademicYearId(
            event.target.value
        );

        setTerms([]);
        setShowForm(false);
        setEditingTerm(null);

        setError("");
        setSuccess("");
    }


    // Opens a blank form for creating a Term in the selected Academic Year.
    function handleAdd() {
        setEditingTerm(null);
        setShowForm(true);

        setError("");
        setSuccess("");
    }


    // Opens the Term form populated with one existing record.
    function handleEdit(
        term
    ) {
        setEditingTerm(
            term
        );

        setShowForm(true);

        setError("");
        setSuccess("");
    }


    // Closes the Term form and clears editing state.
    function handleCancelForm() {
        setShowForm(false);
        setEditingTerm(null);
    }


    // Creates a Term or saves changes to an existing Term.
    async function handleSubmit(
        data
    ) {
        try {
            setSubmitting(true);
            setError("");
            setSuccess("");

            if (editingTerm) {
                const response =
                    await updateTerm(
                        editingTerm.id,
                        data
                    );

                setSuccess(
                    response.message
                );
            } else {
                const response =
                    await createTerm(
                        data
                    );

                setSuccess(
                    response.message
                );
            }

            setShowForm(false);
            setEditingTerm(null);

            await reloadTerms();
        } catch (
            saveError
        ) {
            setError(
                saveError.message ||
                "Unable to save Term."
            );
        } finally {
            setSubmitting(false);
        }
    }


    // Makes one Term current after explicit administrator confirmation.
    async function handleMakeCurrent(
        term
    ) {
        if (
            !window.confirm(
                `Make ${term.name} the current Term?`
            )
        ) {
            return;
        }

        try {
            setBusyId(
                term.id
            );

            setError("");
            setSuccess("");

            const response =
                await makeTermCurrent(
                    term.id
                );

            setSuccess(
                response.message
            );

            await reloadTerms();
        } catch (
            currentError
        ) {
            setError(
                currentError.message ||
                "Unable to change the current Term."
            );
        } finally {
            setBusyId(null);
        }
    }


    // Archives or restores a Term while keeping its academic records intact.
    async function handleChangeStatus(
        term,
        status
    ) {
        const action =
            status ===
            "ARCHIVED"
                ? "Archive"
                : "Restore";

        if (
            !window.confirm(
                `${action} ${term.name}?`
            )
        ) {
            return;
        }

        try {
            setBusyId(
                term.id
            );

            setError("");
            setSuccess("");

            const response =
                await changeTermStatus(
                    term.id,
                    status
                );

            setSuccess(
                response.message
            );

            await reloadTerms();
        } catch (
            statusError
        ) {
            setError(
                statusError.message ||
                `Unable to ${action.toLowerCase()} Term.`
            );
        } finally {
            setBusyId(null);
        }
    }


    const canAddTerm =
        selectedAcademicYear &&
        selectedAcademicYear.status ===
            "ACTIVE" &&
        terms.length < 3;


    return (
        <AppLayout>
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                Terms
                            </h2>

                            <p className="mt-1 text-sm text-gray-600">
                                Configure First, Second and Third Term for each Academic Year.
                            </p>
                        </div>

                        {canAddTerm &&
                            !showForm && (
                                <button
                                    type="button"
                                    onClick={
                                        handleAdd
                                    }
                                    className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white"
                                >
                                    + Add Term
                                </button>
                            )}
                    </header>

                    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <label
                            htmlFor="termAcademicYear"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Academic Year
                        </label>

                        <select
                            id="termAcademicYear"
                            value={
                                selectedAcademicYearId
                            }
                            onChange={
                                handleAcademicYearChange
                            }
                            disabled={
                                loading
                            }
                            className="w-full max-w-md rounded-lg border border-gray-300 px-3 py-2.5"
                        >
                            <option value="">
                                Select Academic Year
                            </option>

                            {academicYears.map(
                                (year) => (
                                    <option
                                        key={
                                            year.id
                                        }
                                        value={
                                            year.id
                                        }
                                    >
                                        {
                                            year.name
                                        }

                                        {year.isCurrent
                                            ? " • Current"
                                            : ""}

                                        {year.status ===
                                        "ARCHIVED"
                                            ? " • Archived"
                                            : ""}
                                    </option>
                                )
                            )}
                        </select>
                    </section>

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

                    {selectedAcademicYear && (
                        <>
                            {selectedAcademicYear.status ===
                                "ARCHIVED" && (
                                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                                    This Academic Year is archived. Its Terms are available for historical review but new Terms cannot be created.
                                </div>
                            )}

                            <TermSummary
                                terms={
                                    terms
                                }
                            />

                            {showForm && (
                                <TermForm
                                    key={
                                        editingTerm?.id ??
                                        `new-term-${selectedAcademicYear.id}`
                                    }
                                    academicYear={
                                        selectedAcademicYear
                                    }
                                    term={
                                        editingTerm
                                    }
                                    existingTerms={
                                        terms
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

                            {loadingTerms ? (
                                <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                                    Loading Terms...
                                </div>
                            ) : (
                                <TermTable
                                    academicYear={
                                        selectedAcademicYear
                                    }
                                    terms={
                                        terms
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
                        </>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
