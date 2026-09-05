/**
 * Teacher Assignments Page
 *
 * Administrator workspace for assigning Teachers to Classes.
 *
 * Context hierarchy:
 * Academic Year → Term → Teacher/Class Assignment
 *
 * State changes caused directly by user selections are handled
 * by event handlers. Effects are reserved for asynchronous API
 * synchronization to satisfy React's strict hooks lint rules.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import TeacherAssignmentForm from
    "../../components/teacher-assignments/TeacherAssignmentForm.jsx";

import TeacherAssignmentTable from
    "../../components/teacher-assignments/TeacherAssignmentTable.jsx";

import {
    getAcademicYears,
} from "../../api/academicYears.api.js";

import {
    getTerms,
} from "../../api/terms.api.js";

import {
    getClasses,
} from "../../api/classes.api.js";

import {
    getUsers,
} from "../../api/users.api.js";

import {
    createTeacherAssignment,
    getTeacherAssignments,
    removeTeacherAssignment,
} from "../../api/teacherAssignments.api.js";


// Displays the administrator Teacher Assignments workspace.
export default function TeacherAssignments() {
    const [
        academicYears,
        setAcademicYears,
    ] = useState([]);

    const [
        terms,
        setTerms,
    ] = useState([]);

    const [
        classes,
        setClasses,
    ] = useState([]);

    const [
        users,
        setUsers,
    ] = useState([]);

    const [
        assignments,
        setAssignments,
    ] = useState([]);

    const [
        academicYearId,
        setAcademicYearId,
    ] = useState("");

    const [
        termId,
        setTermId,
    ] = useState("");

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        assignmentsLoading,
        setAssignmentsLoading,
    ] = useState(false);

    const [
        showForm,
        setShowForm,
    ] = useState(false);

    const [
        submitting,
        setSubmitting,
    ] = useState(false);

    const [
        removingId,
        setRemovingId,
    ] = useState(null);

    const [
        error,
        setError,
    ] = useState("");

    const [
        success,
        setSuccess,
    ] = useState("");


    const teachers =
        useMemo(
            () =>
                users.filter(
                    (
                        user
                    ) =>
                        user.role ===
                        "TEACHER"
                ),
            [
                users,
            ]
        );


    const selectedAcademicYear =
        useMemo(
            () =>
                academicYears.find(
                    (
                        academicYear
                    ) =>
                        academicYear.id ===
                        Number(
                            academicYearId
                        )
                ) ||
                null,
            [
                academicYears,
                academicYearId,
            ]
        );


    const selectedTerm =
        useMemo(
            () =>
                terms.find(
                    (
                        term
                    ) =>
                        term.id ===
                        Number(
                            termId
                        )
                ) ||
                null,
            [
                terms,
                termId,
            ]
        );


    const availableTerms =
        useMemo(
            () =>
                terms.filter(
                    (
                        term
                    ) =>
                        term.academicYearId ===
                        Number(
                            academicYearId
                        )
                ),
            [
                terms,
                academicYearId,
            ]
        );


    useEffect(() => {
        let cancelled =
            false;


        // Loads all setup data required by the assignment workspace.
        async function loadSetupData() {
            try {
                const [
                    academicYearResponse,
                    termResponse,
                    classResponse,
                    userResponse,
                ] =
                    await Promise.all([
                        getAcademicYears(),
                        getTerms(),
                        getClasses(),
                        getUsers(),
                    ]);


                if (
                    cancelled
                ) {
                    return;
                }


                const loadedAcademicYears =
                    academicYearResponse
                        .academicYears ??
                    [];

                const loadedTerms =
                    termResponse
                        .terms ??
                    [];


                setAcademicYears(
                    loadedAcademicYears
                );

                setTerms(
                    loadedTerms
                );

                setClasses(
                    classResponse
                        .classes ??
                    []
                );

                setUsers(
                    userResponse
                        .users ??
                    []
                );


                const currentAcademicYear =
                    loadedAcademicYears.find(
                        (
                            academicYear
                        ) =>
                            academicYear
                                .isCurrent
                    );


                if (
                    currentAcademicYear
                ) {
                    const currentTerm =
                        loadedTerms.find(
                            (
                                term
                            ) =>
                                term.academicYearId ===
                                    currentAcademicYear.id &&
                                term.isCurrent
                        );


                    if (
                        currentTerm
                    ) {
                        setAssignmentsLoading(
                            true
                        );

                        setAcademicYearId(
                            String(
                                currentAcademicYear.id
                            )
                        );

                        setTermId(
                            String(
                                currentTerm.id
                            )
                        );
                    } else {
                        setAcademicYearId(
                            String(
                                currentAcademicYear.id
                            )
                        );
                    }
                }
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load teacher assignment setup data."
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


        loadSetupData();


        return () => {
            cancelled =
                true;
        };
    }, []);


    useEffect(() => {
        if (
            !academicYearId ||
            !termId
        ) {
            return undefined;
        }


        let cancelled =
            false;


        // Loads assignments asynchronously for the selected school period.
        async function loadAssignments() {
            try {
                const response =
                    await getTeacherAssignments({
                        academicYearId:
                            Number(
                                academicYearId
                            ),

                        termId:
                            Number(
                                termId
                            ),
                    });


                if (
                    cancelled
                ) {
                    return;
                }


                setAssignments(
                    response.assignments ??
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
                        "Unable to load teacher assignments."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setAssignmentsLoading(
                        false
                    );
                }
            }
        }


        loadAssignments();


        return () => {
            cancelled =
                true;
        };
    }, [
        academicYearId,
        termId,
    ]);


    // Changes Academic Year and clears data belonging to the previous context.
    function handleAcademicYearChange(
        event
    ) {
        setAcademicYearId(
            event.target.value
        );

        setTermId("");

        setAssignments([]);

        setAssignmentsLoading(
            false
        );

        setShowForm(
            false
        );

        setError("");

        setSuccess("");
    }


    // Changes Term and prepares the page to load that term's assignments.
    function handleTermChange(
        event
    ) {
        const nextTermId =
            event.target.value;


        setTermId(
            nextTermId
        );

        setAssignments([]);

        setAssignmentsLoading(
            Boolean(
                nextTermId
            )
        );

        setShowForm(
            false
        );

        setError("");

        setSuccess("");
    }


    // Opens the Teacher Assignment form.
    function handleOpenForm() {
        setError("");

        setSuccess("");

        setShowForm(
            true
        );
    }


    // Closes the Teacher Assignment form.
    function handleCloseForm() {
        setShowForm(
            false
        );
    }


    // Creates a Teacher ↔ Class assignment and refreshes the current list.
    async function handleCreateAssignment(
        data
    ) {
        setSubmitting(
            true
        );

        setError("");

        setSuccess("");


        try {
            await createTeacherAssignment(
                data
            );


            const response =
                await getTeacherAssignments({
                    academicYearId:
                        data.academicYearId,

                    termId:
                        data.termId,
                });


            setAssignments(
                response.assignments ??
                []
            );

            setShowForm(
                false
            );

            setSuccess(
                "Teacher assigned to class successfully."
            );
        } catch (
            createError
        ) {
            setError(
                createError.message ||
                "Unable to assign teacher."
            );
        } finally {
            setSubmitting(
                false
            );
        }
    }


    // Removes an assignment after administrator confirmation.
    async function handleRemoveAssignment(
        assignment
    ) {
        const confirmed =
            window.confirm(
                `Remove ${assignment.teacher.name} from ${assignment.class.name} for ${assignment.term.name}?`
            );


        if (
            !confirmed
        ) {
            return;
        }


        setRemovingId(
            assignment.id
        );

        setError("");

        setSuccess("");


        try {
            await removeTeacherAssignment(
                assignment.id
            );


            setAssignments(
                (
                    current
                ) =>
                    current.filter(
                        (
                            item
                        ) =>
                            item.id !==
                            assignment.id
                    )
            );

            setSuccess(
                "Teacher assignment removed successfully."
            );
        } catch (
            removeError
        ) {
            setError(
                removeError.message ||
                "Unable to remove teacher assignment."
            );
        } finally {
            setRemovingId(
                null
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
                                Teacher Assignments
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Assign teachers to the classes they are responsible for each term.
                            </p>
                        </div>


                        {academicYearId &&
                            termId &&
                            !showForm && (
                                <button
                                    type="button"
                                    onClick={
                                        handleOpenForm
                                    }
                                    className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900"
                                >
                                    + Assign Teacher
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


                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="teacher-assignment-academic-year"
                                    className="mb-1.5 block text-sm font-medium text-slate-700"
                                >
                                    Academic Year
                                </label>

                                <select
                                    id="teacher-assignment-academic-year"
                                    value={
                                        academicYearId
                                    }
                                    onChange={
                                        handleAcademicYearChange
                                    }
                                    disabled={
                                        loading
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                                >
                                    <option value="">
                                        Select academic year
                                    </option>

                                    {academicYears.map(
                                        (
                                            academicYear
                                        ) => (
                                            <option
                                                key={
                                                    academicYear.id
                                                }
                                                value={
                                                    academicYear.id
                                                }
                                            >
                                                {
                                                    academicYear.name
                                                }

                                                {academicYear.isCurrent
                                                    ? " — Current"
                                                    : ""}
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>


                            <div>
                                <label
                                    htmlFor="teacher-assignment-term"
                                    className="mb-1.5 block text-sm font-medium text-slate-700"
                                >
                                    Term
                                </label>

                                <select
                                    id="teacher-assignment-term"
                                    value={
                                        termId
                                    }
                                    onChange={
                                        handleTermChange
                                    }
                                    disabled={
                                        !academicYearId ||
                                        loading
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                                >
                                    <option value="">
                                        Select term
                                    </option>

                                    {availableTerms.map(
                                        (
                                            term
                                        ) => (
                                            <option
                                                key={
                                                    term.id
                                                }
                                                value={
                                                    term.id
                                                }
                                            >
                                                {
                                                    term.name
                                                }

                                                {term.isCurrent
                                                    ? " — Current"
                                                    : ""}
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>
                        </div>
                    </section>


                    {showForm &&
                        selectedAcademicYear &&
                        selectedTerm && (
                            <TeacherAssignmentForm
                                key={
                                    `${selectedAcademicYear.id}-${selectedTerm.id}`
                                }
                                teachers={
                                    teachers
                                }
                                classes={
                                    classes
                                }
                                academicYear={
                                    selectedAcademicYear
                                }
                                term={
                                    selectedTerm
                                }
                                onSubmit={
                                    handleCreateAssignment
                                }
                                onCancel={
                                    handleCloseForm
                                }
                                submitting={
                                    submitting
                                }
                            />
                        )}


                    {academicYearId &&
                    termId ? (
                        <TeacherAssignmentTable
                            assignments={
                                assignments
                            }
                            loading={
                                assignmentsLoading
                            }
                            removingId={
                                removingId
                            }
                            onRemove={
                                handleRemoveAssignment
                            }
                        />
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                            <h3 className="text-sm font-semibold text-slate-800">
                                Select the school period
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                Choose an Academic Year and Term to manage teacher assignments.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}