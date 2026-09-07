/**
 * Assessments Management Page
 *
 * Coordinates Assessment creation, editing, filtering and archiving.
 *
 * Admins can explicitly choose Academic Year and Term.
 * Teachers do not see those controls; the page still resolves and keeps
 * the current Academic Year and current Term internally, then lets the
 * Teacher work with assigned Class, Subject and Quarter selections only.
 *
 * Academic context remains part of every API request even when it is
 * intentionally hidden from the Teacher interface.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import AssessmentForm from
    "../../components/assessments/AssessmentForm.jsx";

import AssessmentSummary from
    "../../components/assessments/AssessmentSummary.jsx";

import AssessmentTable from
    "../../components/assessments/AssessmentTable.jsx";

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
    getClassSubjects,
} from "../../api/classSubjects.api.js";

import {
    archiveAssessment,
    createAssessment,
    getAssessments,
    updateAssessment,
} from "../../api/assessments.api.js";

import {
    useAuth,
} from "../../hooks/useAuth.js";


const QUARTER_LABELS = {
    FIRST:
        "1st Quarter",

    SECOND:
        "2nd Quarter",

    THIRD:
        "3rd Quarter",

    FOURTH:
        "4th Quarter",
};


// Coordinates Assessment context selection and Assessment operations.
export default function Assessments() {
    const {
        user,
    } = useAuth();

    const canManage =
        user?.role ===
        "ADMIN" ||
        user?.role ===
        "TEACHER";

    const isAdmin =
        user?.role ===
        "ADMIN";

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
        classSubjects,
        setClassSubjects,
    ] = useState([]);

    const [
        assessments,
        setAssessments,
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
        classId,
        setClassId,
    ] = useState("");

    const [
        subjectId,
        setSubjectId,
    ] = useState("");

    const [
        quarter,
        setQuarter,
    ] = useState("");

    const [
        showForm,
        setShowForm,
    ] = useState(false);

    const [
        editingAssessment,
        setEditingAssessment,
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
        initialLoading,
        setInitialLoading,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState("");

    const [
        success,
        setSuccess,
    ] = useState("");


    /*
     * ClassSubject returns junction records.
     *
     * Assessment selectors only need the nested Subject records.
     */
    const assignedSubjects =
        useMemo(
            () =>
                classSubjects
                    .map(
                        (item) =>
                            item.subject
                    )
                    .filter(Boolean),
            [
                classSubjects,
            ]
        );


    const selectedAcademicYear =
        academicYears.find(
            (item) =>
                Number(item.id) ===
                Number(
                    academicYearId
                )
        );

    const selectedTerm =
        terms.find(
            (item) =>
                Number(item.id) ===
                Number(
                    termId
                )
        );

    const selectedClass =
        classes.find(
            (item) =>
                Number(item.id) ===
                Number(
                    classId
                )
        );

    const selectedSubject =
        assignedSubjects.find(
            (item) =>
                Number(item.id) ===
                Number(
                    subjectId
                )
        );


    const contextComplete =
        Boolean(
            academicYearId &&
            termId &&
            classId &&
            subjectId &&
            quarter
        );


    const assessmentContext = {
        academicYearName:
            selectedAcademicYear?.name ??
            "—",

        termName:
            selectedTerm?.name ??
            "—",

        className:
            selectedClass?.name ??
            "—",

        subjectName:
            selectedSubject?.name ??
            "—",

        quarterName:
            QUARTER_LABELS[
                quarter
            ] ??
            "—",
    };


    useEffect(() => {
        let cancelled =
            false;

        // Loads Academic Years and active Classes required by the Assessment page.
        async function loadInitialContext() {
            try {
                const [
                    yearResponse,
                    classResponse,
                ] =
                    await Promise.all([
                        getAcademicYears(),

                        getClasses({
                            status:
                                "ACTIVE",
                        }),
                    ]);

                if (
                    cancelled
                ) {
                    return;
                }

                const years =
                    yearResponse
                        .academicYears ??
                    [];

                setAcademicYears(
                    years
                );

                setClasses(
                    classResponse
                        .classes ??
                    []
                );

                const currentYear =
                    years.find(
                        (year) =>
                            year.isCurrent
                    );

                if (
                    currentYear
                ) {
                    setAcademicYearId(
                        String(
                            currentYear.id
                        )
                    );
                }
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load Assessment context."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setInitialLoading(
                        false
                    );
                }
            }
        }

        loadInitialContext();

        return () => {
            cancelled = true;
        };
    }, []);


    useEffect(() => {
        if (
            !academicYearId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads Terms belonging to the selected Academic Year.
        async function loadAcademicYearTerms() {
            try {
                const response =
                    await getTerms({
                        academicYearId,
                    });

                if (
                    cancelled
                ) {
                    return;
                }

                const loadedTerms =
                    response.terms ??
                    [];

                setTerms(
                    loadedTerms
                );

                const currentTerm =
                    loadedTerms.find(
                        (term) =>
                            term.isCurrent
                    );

                if (
                    currentTerm
                ) {
                    setTermId(
                        String(
                            currentTerm.id
                        )
                    );
                }
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load Terms."
                    );
                }
            }
        }

        loadAcademicYearTerms();

        return () => {
            cancelled = true;
        };
    }, [
        academicYearId,
    ]);


    useEffect(() => {
        if (
            !classId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads Subjects officially assigned to the selected Class.
        async function loadAssignedSubjects() {
            try {
                const response =
                    await getClassSubjects(
                        classId
                    );

                if (
                    cancelled
                ) {
                    return;
                }

                setClassSubjects(
                    response.subjects ??
                    []
                );
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setClassSubjects([]);

                    setError(
                        loadError.message ||
                        "Unable to load assigned Subjects."
                    );
                }
            }
        }

        loadAssignedSubjects();

        return () => {
            cancelled = true;
        };
    }, [
        classId,
    ]);


    useEffect(() => {
        if (
            !termId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Retrieves Assessments matching the selected page context.
        async function loadAssessments() {
            try {
                const response =
                    await getAssessments({
                        termId,
                        classId,
                        subjectId,
                        quarter,
                    });

                if (
                    !cancelled
                ) {
                    setAssessments(
                        response.assessments ??
                        []
                    );
                }
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setAssessments([]);

                    setError(
                        loadError.message ||
                        "Unable to load Assessments."
                    );
                }
            }
        }

        loadAssessments();

        return () => {
            cancelled = true;
        };
    }, [
        termId,
        classId,
        subjectId,
        quarter,
    ]);


    // Reloads Assessments after create, edit or archive operations.
    async function reloadAssessments() {
        if (
            !termId
        ) {
            return;
        }

        const response =
            await getAssessments({
                termId,
                classId,
                subjectId,
                quarter,
            });

        setAssessments(
            response.assessments ??
            []
        );
    }


    // Changes Academic Year and resets every dependent context value.
    function handleAcademicYearChange(
        event
    ) {
        setAcademicYearId(
            event.target.value
        );

        setTerms([]);
        setTermId("");
        setClassId("");
        setSubjectId("");
        setQuarter("");
        setClassSubjects([]);
        setAssessments([]);

        setShowForm(false);
        setEditingAssessment(null);

        setError("");
        setSuccess("");
    }


    // Changes Term and resets lower-level Assessment context.
    function handleTermChange(
        event
    ) {
        setTermId(
            event.target.value
        );

        setClassId("");
        setSubjectId("");
        setQuarter("");
        setClassSubjects([]);
        setAssessments([]);

        setShowForm(false);
        setEditingAssessment(null);

        setError("");
        setSuccess("");
    }


    // Changes Class and resets Subject and Quarter selections.
    function handleClassChange(
        event
    ) {
        setClassId(
            event.target.value
        );

        setSubjectId("");
        setQuarter("");
        setClassSubjects([]);

        setShowForm(false);
        setEditingAssessment(null);

        setError("");
        setSuccess("");
    }


    // Changes Subject and resets Quarter selection.
    function handleSubjectChange(
        event
    ) {
        setSubjectId(
            event.target.value
        );

        setQuarter("");

        setShowForm(false);
        setEditingAssessment(null);

        setError("");
        setSuccess("");
    }


    // Changes the reporting Quarter and closes any stale open form.
    function handleQuarterChange(
        event
    ) {
        setQuarter(
            event.target.value
        );

        setShowForm(false);
        setEditingAssessment(null);

        setError("");
        setSuccess("");
    }


    // Opens a new Assessment form only when the academic context is complete.
    function handleAdd() {
        if (
            !contextComplete
        ) {
            setError(
                isAdmin
                    ? "Select Academic Year, Term, Class, Subject and Quarter first."
                    : "Select Class, Subject and Quarter first."
            );

            return;
        }

        setEditingAssessment(
            null
        );

        setShowForm(
            true
        );

        setError("");
        setSuccess("");
    }


    // Opens an existing Assessment for editing.
    function handleEdit(
        assessment
    ) {
        setEditingAssessment(
            assessment
        );

        setShowForm(
            true
        );

        setError("");
        setSuccess("");
    }


    // Closes the create/edit form.
    function handleCancelForm() {
        setShowForm(
            false
        );

        setEditingAssessment(
            null
        );
    }


    // Creates an Assessment or updates its editable fields.
    async function handleSubmit(
        formData
    ) {
        try {
            setSubmitting(
                true
            );

            setError("");
            setSuccess("");

            let response;

            if (
                editingAssessment
            ) {
                response =
                    await updateAssessment(
                        editingAssessment.id,
                        {
                            ...formData,

                            quarter,
                        }
                    );
            } else {
                response =
                    await createAssessment({
                        classId:
                            Number(
                                classId
                            ),

                        subjectId:
                            Number(
                                subjectId
                            ),

                        termId:
                            Number(
                                termId
                            ),

                        quarter,

                        ...formData,
                    });
            }

            setSuccess(
                response.message ||
                (
                    editingAssessment
                        ? "Assessment updated successfully."
                        : "Assessment created successfully."
                )
            );

            setShowForm(
                false
            );

            setEditingAssessment(
                null
            );

            await reloadAssessments();
        } catch (
            saveError
        ) {
            setError(
                saveError.message ||
                "Unable to save Assessment."
            );
        } finally {
            setSubmitting(
                false
            );
        }
    }


    // Archives an Assessment while preserving existing Student Score records.
    async function handleArchive(
        assessment
    ) {
        const confirmed =
            window.confirm(
                `Archive ${assessment.name}? Existing Student Scores will remain attached to it.`
            );

        if (
            !confirmed
        ) {
            return;
        }

        try {
            setBusyId(
                assessment.id
            );

            setError("");
            setSuccess("");

            const response =
                await archiveAssessment(
                    assessment.id
                );

            setSuccess(
                response.message ||
                "Assessment archived successfully."
            );

            await reloadAssessments();
        } catch (
            archiveError
        ) {
            setError(
                archiveError.message ||
                "Unable to archive Assessment."
            );
        } finally {
            setBusyId(
                null
            );
        }
    }


    if (
        initialLoading
    ) {
        return (
            <AppLayout>
                <div className="p-6 text-gray-500">
                    Loading Assessments...
                </div>
            </AppLayout>
        );
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Assessments
                            </h1>

                            <p className="mt-1 text-sm text-gray-600">
                                {isAdmin
                                    ? "Select the academic context once, then manage its assessments."
                                    : "Select your class, subject and quarter, then manage assessments."}
                            </p>
                        </div>

                        {canManage && (
                            <button
                                type="button"
                                onClick={
                                    handleAdd
                                }
                                disabled={
                                    !contextComplete ||
                                    showForm
                                }
                                className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                + Add Assessment
                            </button>
                        )}
                    </header>

                    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="mb-4">
                            <h2 className="font-semibold text-gray-900">
                                Assessment Context
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                {isAdmin
                                    ? "Complete these selections before creating an assessment."
                                    : "Choose your assigned class, subject and quarter before creating an assessment."}
                            </p>
                        </div>

                        <div
                            className={
                                isAdmin
                                    ? "grid gap-4 md:grid-cols-2 xl:grid-cols-5"
                                    : "grid gap-4 md:grid-cols-3"
                            }
                        >
                            {isAdmin && (
                                <>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Academic Year
                                        </label>

                                        <select
                                            value={
                                                academicYearId
                                            }
                                            onChange={
                                                handleAcademicYearChange
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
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
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Term
                                        </label>

                                        <select
                                            value={
                                                termId
                                            }
                                            onChange={
                                                handleTermChange
                                            }
                                            disabled={
                                                !academicYearId
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 disabled:bg-gray-100"
                                        >
                                            <option value="">
                                                Select Term
                                            </option>

                                            {terms.map(
                                                (term) => (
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
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Class
                                </label>

                                <select
                                    value={
                                        classId
                                    }
                                    onChange={
                                        handleClassChange
                                    }
                                    disabled={
                                        !termId
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 disabled:bg-gray-100"
                                >
                                    <option value="">
                                        Select Class
                                    </option>

                                    {classes.map(
                                        (
                                            classItem
                                        ) => (
                                            <option
                                                key={
                                                    classItem.id
                                                }
                                                value={
                                                    classItem.id
                                                }
                                            >
                                                {
                                                    classItem.name
                                                }
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Subject
                                </label>

                                <select
                                    value={
                                        subjectId
                                    }
                                    onChange={
                                        handleSubjectChange
                                    }
                                    disabled={
                                        !classId
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 disabled:bg-gray-100"
                                >
                                    <option value="">
                                        {!classId
                                            ? "Select Class first"
                                            : assignedSubjects.length ===
                                              0
                                            ? "No assigned Subjects"
                                            : "Select Subject"}
                                    </option>

                                    {assignedSubjects.map(
                                        (subject) => (
                                            <option
                                                key={
                                                    subject.id
                                                }
                                                value={
                                                    subject.id
                                                }
                                            >
                                                {
                                                    subject.name
                                                }
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Quarter
                                </label>

                                <select
                                    value={
                                        quarter
                                    }
                                    onChange={
                                        handleQuarterChange
                                    }
                                    disabled={
                                        !subjectId
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 disabled:bg-gray-100"
                                >
                                    <option value="">
                                        Select Quarter
                                    </option>

                                    <option value="FIRST">
                                        1st Quarter
                                    </option>

                                    <option value="SECOND">
                                        2nd Quarter
                                    </option>

                                    <option value="THIRD">
                                        3rd Quarter
                                    </option>

                                    <option value="FOURTH">
                                        4th Quarter
                                    </option>
                                </select>
                            </div>
                        </div>

                        {contextComplete && (
                            <div className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                                Context ready:{" "}

                                {isAdmin && (
                                    <>
                                        <strong>
                                            {
                                                selectedAcademicYear?.name
                                            }
                                        </strong>

                                        {" • "}

                                        <strong>
                                            {
                                                selectedTerm?.name
                                            }
                                        </strong>

                                        {" • "}
                                    </>
                                )}

                                <strong>
                                    {
                                        selectedClass?.name
                                    }
                                </strong>

                                {" • "}

                                <strong>
                                    {
                                        selectedSubject?.name
                                    }
                                </strong>

                                {" • "}

                                <strong>
                                    {
                                        QUARTER_LABELS[
                                            quarter
                                        ]
                                    }
                                </strong>
                            </div>
                        )}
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

                    {contextComplete && (
                        <AssessmentSummary
                            assessments={
                                assessments
                            }
                        />
                    )}

                    {showForm &&
                        canManage &&
                        contextComplete && (
                            <AssessmentForm
                                key={
                                    editingAssessment?.id ??
                                    "new-assessment"
                                }
                                assessment={
                                    editingAssessment
                                }
                                context={
                                    assessmentContext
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

                    {contextComplete ? (
                        <AssessmentTable
                            assessments={
                                assessments
                            }
                            busyId={
                                busyId
                            }
                            canManage={
                                canManage
                            }
                            onEdit={
                                handleEdit
                            }
                            onArchive={
                                handleArchive
                            }
                        />
                    ) : (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                            <h3 className="font-semibold text-gray-800">
                                Select Assessment Context
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {isAdmin
                                    ? "Choose Academic Year, Term, Class, Subject and Quarter to view or create assessments."
                                    : "Choose Class, Subject and Quarter to view or create assessments."}
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
