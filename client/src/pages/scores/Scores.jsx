/**
 * Score Entry Page
 *
 * This page coordinates the complete teacher score-entry workflow.
 *
 * Academic flow:
 *
 * Academic Year
 *      ↓
 * Term
 *      ↓
 * Class
 *      ↓
 * Subject
 *      ↓
 * Assessment
 *      ↓
 * Student Enrollments
 *      ↓
 * Score Entry
 *
 * Responsibilities:
 * - Load available assessments.
 * - Derive the academic selection hierarchy.
 * - Load the correct class roster.
 * - Merge existing StudentScore records with students.
 * - Track new and edited scores.
 * - Search/filter the score sheet.
 * - Protect unsaved work.
 * - Save new scores in bulk.
 * - PATCH existing scores that were changed.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import ScoreContextFilters from
    "../../components/scores/ScoreContextFilters.jsx";

import ScoreSummary from
    "../../components/scores/ScoreSummary.jsx";

import ScoreEntryToolbar from
    "../../components/scores/ScoreEntryToolbar.jsx";

import ScoreEntryTable from
    "../../components/scores/ScoreEntryTable.jsx";

import ScoreSaveBar from
    "../../components/scores/ScoreSaveBar.jsx";

import {
    getAssessments,
} from "../../api/assessments.api.js";

import {
    getEnrollments,
} from "../../api/enrollments.api.js";

import {
    createBulkStudentScores,
    getStudentScores,
    updateStudentScore,
} from "../../api/studentScores.api.js";

import {
    getScoreRowStatus,
    getScoreSummary,
    getStudentName,
    hasUnsavedScoreChange,
    SCORE_ROW_STATUS,
    uniqueById,
} from "../../utils/scoreEntry.utils.js";


// Provides the complete score-entry interface and coordinates its API requests.
export default function Scores() {
    const [
        assessments,
        setAssessments,
    ] = useState([]);

    const [
        selectedAcademicYearId,
        setSelectedAcademicYearId,
    ] = useState("");

    const [
        selectedTermId,
        setSelectedTermId,
    ] = useState("");

    const [
        selectedClassId,
        setSelectedClassId,
    ] = useState("");

    const [
        selectedSubjectId,
        setSelectedSubjectId,
    ] = useState("");

    const [
        selectedAssessmentId,
        setSelectedAssessmentId,
    ] = useState("");

    const [
        rows,
        setRows,
    ] = useState([]);

    const [
        searchTerm,
        setSearchTerm,
    ] = useState("");

    const [
        viewFilter,
        setViewFilter,
    ] = useState("ALL");

    const [
        loadingAssessments,
        setLoadingAssessments,
    ] = useState(true);

    const [
        loadingSheet,
        setLoadingSheet,
    ] = useState(false);

    const [
        saving,
        setSaving,
    ] = useState(false);

    const [
        error,
        setError,
    ] = useState("");

    const [
        success,
        setSuccess,
    ] = useState("");

    const [
        refreshKey,
        setRefreshKey,
    ] = useState(0);


    const academicYears =
        useMemo(
            () => {
                const years =
                    assessments
                        .map(
                            (
                                assessment
                            ) =>
                                assessment
                                    .term
                                    ?.academicYear
                        )
                        .filter(
                            Boolean
                        );

                return uniqueById(
                    years
                ).sort(
                    (a, b) =>
                        new Date(
                            b.startDate
                        ) -
                        new Date(
                            a.startDate
                        )
                );
            },
            [assessments]
        );


    const terms =
        useMemo(
            () => {
                if (
                    !selectedAcademicYearId
                ) {
                    return [];
                }

                return uniqueById(
                    assessments
                        .filter(
                            (
                                assessment
                            ) =>
                                String(
                                    assessment
                                        .term
                                        ?.academicYearId
                                ) ===
                                String(
                                    selectedAcademicYearId
                                )
                        )
                        .map(
                            (
                                assessment
                            ) =>
                                assessment.term
                        )
                ).sort(
                    (a, b) =>
                        new Date(
                            a.startDate
                        ) -
                        new Date(
                            b.startDate
                        )
                );
            },
            [
                assessments,
                selectedAcademicYearId,
            ]
        );


    const classes =
        useMemo(
            () => {
                if (
                    !selectedTermId
                ) {
                    return [];
                }

                return uniqueById(
                    assessments
                        .filter(
                            (
                                assessment
                            ) =>
                                String(
                                    assessment
                                        .termId
                                ) ===
                                String(
                                    selectedTermId
                                )
                        )
                        .map(
                            (
                                assessment
                            ) =>
                                assessment.class
                        )
                ).sort(
                    (a, b) =>
                        a.name.localeCompare(
                            b.name,
                            undefined,
                            {
                                numeric:
                                    true,
                            }
                        )
                );
            },
            [
                assessments,
                selectedTermId,
            ]
        );


    const subjects =
        useMemo(
            () => {
                if (
                    !selectedTermId ||
                    !selectedClassId
                ) {
                    return [];
                }

                return uniqueById(
                    assessments
                        .filter(
                            (
                                assessment
                            ) =>
                                String(
                                    assessment
                                        .termId
                                ) ===
                                    String(
                                        selectedTermId
                                    ) &&
                                String(
                                    assessment
                                        .classId
                                ) ===
                                    String(
                                        selectedClassId
                                    )
                        )
                        .map(
                            (
                                assessment
                            ) =>
                                assessment.subject
                        )
                ).sort(
                    (a, b) =>
                        a.name.localeCompare(
                            b.name
                        )
                );
            },
            [
                assessments,
                selectedTermId,
                selectedClassId,
            ]
        );


    const availableAssessments =
        useMemo(
            () => {
                if (
                    !selectedTermId ||
                    !selectedClassId ||
                    !selectedSubjectId
                ) {
                    return [];
                }

                return assessments
                    .filter(
                        (
                            assessment
                        ) =>
                            String(
                                assessment
                                    .termId
                            ) ===
                                String(
                                    selectedTermId
                                ) &&
                            String(
                                assessment
                                    .classId
                            ) ===
                                String(
                                    selectedClassId
                                ) &&
                            String(
                                assessment
                                    .subjectId
                            ) ===
                                String(
                                    selectedSubjectId
                                )
                    )
                    .sort(
                        (a, b) =>
                            a.name.localeCompare(
                                b.name
                            )
                    );
            },
            [
                assessments,
                selectedTermId,
                selectedClassId,
                selectedSubjectId,
            ]
        );


    const selectedAssessment =
        useMemo(
            () =>
                assessments.find(
                    (
                        assessment
                    ) =>
                        String(
                            assessment.id
                        ) ===
                        String(
                            selectedAssessmentId
                        )
                ) ?? null,
            [
                assessments,
                selectedAssessmentId,
            ]
        );


    const summary =
        useMemo(
            () =>
                getScoreSummary(
                    rows
                ),
            [rows]
        );


    const hasUnsavedChanges =
        summary.unsaved > 0;


    const visibleRows =
        useMemo(
            () => {
                const normalizedSearch =
                    searchTerm
                        .trim()
                        .toLowerCase();

                return rows.filter(
                    (row) => {
                        const status =
                            getScoreRowStatus(
                                row
                            );

                        const matchesSearch =
                            !normalizedSearch ||
                            row.studentName
                                .toLowerCase()
                                .includes(
                                    normalizedSearch
                                ) ||
                            row.student
                                .admissionNo
                                .toLowerCase()
                                .includes(
                                    normalizedSearch
                                );

                        if (
                            !matchesSearch
                        ) {
                            return false;
                        }

                        if (
                            viewFilter ===
                            "INCOMPLETE"
                        ) {
                            return (
                                status ===
                                SCORE_ROW_STATUS.MISSING
                            );
                        }

                        if (
                            viewFilter ===
                            "CHANGED"
                        ) {
                            return (
                                status ===
                                    SCORE_ROW_STATUS.NEW ||
                                status ===
                                    SCORE_ROW_STATUS.CHANGED
                            );
                        }

                        return true;
                    }
                );
            },
            [
                rows,
                searchTerm,
                viewFilter,
            ]
        );


    useEffect(() => {
        let cancelled =
            false;

        // Loads all active assessments used to derive the cascading academic selectors.
        async function loadAssessments() {
            try {
                const result =
                    await getAssessments({
                        status:
                            "ACTIVE",
                    });

                if (cancelled) {
                    return;
                }

                const loadedAssessments =
                    result.assessments ??
                    [];

                setAssessments(
                    loadedAssessments
                );

                const currentAssessment =
                    loadedAssessments.find(
                        (
                            assessment
                        ) =>
                            assessment
                                .term
                                ?.academicYear
                                ?.isCurrent &&
                            assessment
                                .term
                                ?.isCurrent
                    );

                if (
                    currentAssessment
                ) {
                    setSelectedAcademicYearId(
                        String(
                            currentAssessment
                                .term
                                .academicYearId
                        )
                    );

                    setSelectedTermId(
                        String(
                            currentAssessment
                                .termId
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
                        "Unable to load assessments."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoadingAssessments(
                        false
                    );
                }
            }
        }

        loadAssessments();

        return () => {
            cancelled = true;
        };
    }, []);


    useEffect(() => {
        if (
            !selectedAssessment
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads the selected assessment's active roster and existing score records.
        async function loadScoreSheet() {
            try {
                const [
                    enrollmentResult,
                    scoreResult,
                ] =
                    await Promise.all([
                        getEnrollments({
                            classId:
                                selectedAssessment
                                    .classId,

                            termId:
                                selectedAssessment
                                    .termId,

                            academicYearId:
                                selectedAssessment
                                    .term
                                    .academicYearId,

                            status:
                                "ACTIVE",
                        }),

                        getStudentScores({
                            assessmentId:
                                selectedAssessment
                                    .id,
                        }),
                    ]);

                if (cancelled) {
                    return;
                }

                const enrollments =
                    enrollmentResult
                        .enrollments ??
                    [];

                const existingScores =
                    scoreResult
                        .studentScores ??
                    [];

                const scoreMap =
                    new Map(
                        existingScores.map(
                            (
                                studentScore
                            ) => [
                                studentScore
                                    .enrollmentId,

                                studentScore,
                            ]
                        )
                    );

                const nextRows =
                    enrollments
                        .map(
                            (
                                enrollment
                            ) => {
                                const existingScore =
                                    scoreMap.get(
                                        enrollment.id
                                    );

                                const scoreValue =
                                    existingScore
                                        ? String(
                                              existingScore.score
                                          )
                                        : "";

                                return {
                                    enrollmentId:
                                        enrollment.id,

                                    studentScoreId:
                                        existingScore
                                            ?.id ??
                                        null,

                                    student:
                                        enrollment.student,

                                    studentName:
                                        getStudentName(
                                            enrollment.student
                                        ),

                                    score:
                                        scoreValue,

                                    originalScore:
                                        scoreValue,
                                };
                            }
                        )
                        .sort(
                            (a, b) =>
                                a.studentName.localeCompare(
                                    b.studentName
                                )
                        );

                setRows(
                    nextRows
                );
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setRows([]);

                    setError(
                        loadError.message ||
                        "Unable to load the score sheet."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoadingSheet(
                        false
                    );
                }
            }
        }

        loadScoreSheet();

        return () => {
            cancelled = true;
        };
    }, [
        selectedAssessment,
        refreshKey,
    ]);


    useEffect(() => {
        if (
            !hasUnsavedChanges
        ) {
            return undefined;
        }

        // Warns the user before closing or refreshing the browser with unsaved marks.
        function handleBeforeUnload(
            event
        ) {
            event.preventDefault();

            event.returnValue =
                "";
        }

        window.addEventListener(
            "beforeunload",
            handleBeforeUnload
        );

        return () => {
            window.removeEventListener(
                "beforeunload",
                handleBeforeUnload
            );
        };
    }, [
        hasUnsavedChanges,
    ]);


    // Confirms whether the teacher is willing to discard unsaved score changes.
    function confirmDiscardChanges() {
        if (
            !hasUnsavedChanges
        ) {
            return true;
        }

        return window.confirm(
            `You have ${summary.unsaved} unsaved score ${
                summary.unsaved ===
                1
                    ? "change"
                    : "changes"
            }. Discard them and continue?`
        );
    }


    // Clears the current score sheet and its temporary interface state.
    function clearScoreSheet() {
        setRows([]);
        setSearchTerm("");
        setViewFilter("ALL");
        setError("");
        setSuccess("");
        setLoadingSheet(
            false
        );
    }


    // Changes the academic year and resets all lower-level academic selections.
    function handleAcademicYearChange(
        event
    ) {
        const value =
            event.target.value;

        if (
            value ===
            selectedAcademicYearId
        ) {
            return;
        }

        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedAcademicYearId(
            value
        );

        setSelectedTermId("");
        setSelectedClassId("");
        setSelectedSubjectId("");
        setSelectedAssessmentId("");
    }


    // Changes the term and resets class, subject, and assessment selections.
    function handleTermChange(
        event
    ) {
        const value =
            event.target.value;

        if (
            value ===
            selectedTermId
        ) {
            return;
        }

        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedTermId(
            value
        );

        setSelectedClassId("");
        setSelectedSubjectId("");
        setSelectedAssessmentId("");
    }


    // Changes the class and clears selections that depend on that class.
    function handleClassChange(
        event
    ) {
        const value =
            event.target.value;

        if (
            value ===
            selectedClassId
        ) {
            return;
        }

        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedClassId(
            value
        );

        setSelectedSubjectId("");
        setSelectedAssessmentId("");
    }


    // Changes the subject and clears the previously selected assessment.
    function handleSubjectChange(
        event
    ) {
        const value =
            event.target.value;

        if (
            value ===
            selectedSubjectId
        ) {
            return;
        }

        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedSubjectId(
            value
        );

        setSelectedAssessmentId("");
    }


    // Selects an assessment and prepares the interface to load its score sheet.
    function handleAssessmentChange(
        event
    ) {
        const value =
            event.target.value;

        if (
            value ===
            selectedAssessmentId
        ) {
            return;
        }

        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedAssessmentId(
            value
        );

        if (value) {
            setLoadingSheet(
                true
            );
        }
    }


    // Updates one student's score locally without immediately writing to the database.
    function handleScoreChange(
        enrollmentId,
        value
    ) {
        setRows(
            (currentRows) =>
                currentRows.map(
                    (row) =>
                        row.enrollmentId ===
                        enrollmentId
                            ? {
                                  ...row,

                                  score:
                                      value,
                              }
                            : row
                )
        );

        setError("");
        setSuccess("");
    }


    // Changes the client-side student search value.
    function handleSearchChange(
        event
    ) {
        setSearchTerm(
            event.target.value
        );
    }


    // Changes which score-row status is currently displayed.
    function handleViewFilterChange(
        filter
    ) {
        setViewFilter(
            filter
        );
    }


    // Restores saved scores and removes newly entered unsaved scores.
    function handleResetChanges() {
        if (
            !hasUnsavedChanges
        ) {
            return;
        }

        const confirmed =
            window.confirm(
                "Reset all unsaved score changes?"
            );

        if (!confirmed) {
            return;
        }

        setRows(
            (currentRows) =>
                currentRows.map(
                    (row) => ({
                        ...row,

                        score:
                            row.studentScoreId
                                ? row.originalScore
                                : "",
                    })
                )
        );

        setError("");
        setSuccess(
            "Unsaved changes reset."
        );
    }


    // Validates scores before the frontend sends them to the backend.
    function validateRowsForSave() {
        if (
            !selectedAssessment
        ) {
            return "Select an assessment first.";
        }

        for (
            const row
            of rows
        ) {
            if (
                row.studentScoreId &&
                row.score ===
                    ""
            ) {
                return `A saved score for ${row.studentName} cannot be cleared. Enter a score instead.`;
            }

            if (
                row.score === ""
            ) {
                continue;
            }

            const numericScore =
                Number(
                    row.score
                );

            if (
                !Number.isFinite(
                    numericScore
                ) ||
                numericScore <
                    0
            ) {
                return `Enter a valid score for ${row.studentName}.`;
            }

            if (
                numericScore >
                selectedAssessment
                    .maxScore
            ) {
                return `${row.studentName}'s score cannot exceed ${selectedAssessment.maxScore}.`;
            }
        }

        return null;
    }


    // Saves new scores in bulk and updates already-recorded scores that changed.
    async function handleSaveScores() {
        const validationMessage =
            validateRowsForSave();

        if (
            validationMessage
        ) {
            setError(
                validationMessage
            );

            return;
        }

        const changedRows =
            rows.filter(
                hasUnsavedScoreChange
            );

        if (
            changedRows.length ===
            0
        ) {
            return;
        }

        const newRecords =
            changedRows
                .filter(
                    (row) =>
                        getScoreRowStatus(
                            row
                        ) ===
                        SCORE_ROW_STATUS.NEW
                )
                .map(
                    (row) => ({
                        enrollmentId:
                            row.enrollmentId,

                        score:
                            Number(
                                row.score
                            ),
                    })
                );

        const updatedRows =
            changedRows.filter(
                (row) =>
                    getScoreRowStatus(
                        row
                    ) ===
                    SCORE_ROW_STATUS.CHANGED
            );

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            if (
                newRecords.length >
                0
            ) {
                await createBulkStudentScores({
                    assessmentId:
                        selectedAssessment.id,

                    records:
                        newRecords,
                });
            }

            if (
                updatedRows.length >
                0
            ) {
                await Promise.all(
                    updatedRows.map(
                        (row) =>
                            updateStudentScore(
                                row.studentScoreId,
                                {
                                    score:
                                        Number(
                                            row.score
                                        ),
                                }
                            )
                    )
                );
            }

            setSuccess(
                `${changedRows.length} score ${
                    changedRows.length ===
                    1
                        ? "change"
                        : "changes"
                } saved successfully.`
            );

            setLoadingSheet(
                true
            );

            setRefreshKey(
                (current) =>
                    current + 1
            );
        } catch (
            saveError
        ) {
            setError(
                saveError.message ||
                "Unable to save scores."
            );

            setLoadingSheet(
                true
            );

            setRefreshKey(
                (current) =>
                    current + 1
            );
        } finally {
            setSaving(false);
        }
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Score Entry
                        </h2>

                        <p className="mt-1 text-sm text-gray-600">
                            Select an assessment, enter student marks, and save your changes.
                        </p>
                    </header>

                    <ScoreContextFilters
                        academicYears={
                            academicYears
                        }
                        terms={
                            terms
                        }
                        classes={
                            classes
                        }
                        subjects={
                            subjects
                        }
                        assessments={
                            availableAssessments
                        }
                        academicYearId={
                            selectedAcademicYearId
                        }
                        termId={
                            selectedTermId
                        }
                        classId={
                            selectedClassId
                        }
                        subjectId={
                            selectedSubjectId
                        }
                        assessmentId={
                            selectedAssessmentId
                        }
                        onAcademicYearChange={
                            handleAcademicYearChange
                        }
                        onTermChange={
                            handleTermChange
                        }
                        onClassChange={
                            handleClassChange
                        }
                        onSubjectChange={
                            handleSubjectChange
                        }
                        onAssessmentChange={
                            handleAssessmentChange
                        }
                        loading={
                            loadingAssessments
                        }
                        disabled={
                            saving
                        }
                    />

                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                            {
                                success
                            }
                        </div>
                    )}

                    {!selectedAssessment && (
                        <section className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                            <h3 className="font-semibold text-gray-800">
                                Select an assessment
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                Complete the academic selections above to open the class score sheet.
                            </p>
                        </section>
                    )}

                    {selectedAssessment && (
                        <>
                            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                                <p className="text-sm font-medium text-gray-500">
                                    Current Assessment
                                </p>

                                <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">
                                            {
                                                selectedAssessment
                                                    .subject
                                                    ?.name
                                            }
                                            {" — "}
                                            {
                                                selectedAssessment
                                                    .name
                                            }
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {
                                                selectedAssessment
                                                    .class
                                                    ?.name
                                            }
                                            {" • "}
                                            {
                                                selectedAssessment
                                                    .term
                                                    ?.name
                                            }
                                            {" • "}
                                            {
                                                selectedAssessment
                                                    .term
                                                    ?.academicYear
                                                    ?.name
                                            }
                                        </p>
                                    </div>

                                    <p className="text-sm font-semibold text-gray-700">
                                        Maximum:{" "}
                                        {
                                            selectedAssessment
                                                .maxScore
                                        }
                                    </p>
                                </div>
                            </section>

                            <ScoreSummary
                                summary={
                                    summary
                                }
                                assessment={
                                    selectedAssessment
                                }
                            />

                            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                                <ScoreEntryToolbar
                                    searchTerm={
                                        searchTerm
                                    }
                                    onSearchChange={
                                        handleSearchChange
                                    }
                                    viewFilter={
                                        viewFilter
                                    }
                                    onViewFilterChange={
                                        handleViewFilterChange
                                    }
                                    visibleCount={
                                        visibleRows.length
                                    }
                                    totalCount={
                                        rows.length
                                    }
                                />

                                {loadingSheet ? (
                                    <div className="p-10 text-center text-gray-500">
                                        Loading score sheet...
                                    </div>
                                ) : rows.length ===
                                  0 ? (
                                    <div className="p-10 text-center">
                                        <h3 className="font-semibold text-gray-800">
                                            No students found
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-500">
                                            There are no active enrollments for this class and academic period.
                                        </p>
                                    </div>
                                ) : (
                                    <ScoreEntryTable
                                        rows={
                                            visibleRows
                                        }
                                        maxScore={
                                            selectedAssessment
                                                .maxScore
                                        }
                                        onScoreChange={
                                            handleScoreChange
                                        }
                                        disabled={
                                            saving
                                        }
                                    />
                                )}

                                {rows.length >
                                    0 && (
                                    <ScoreSaveBar
                                        unsavedCount={
                                            summary.unsaved
                                        }
                                        saving={
                                            saving
                                        }
                                        onReset={
                                            handleResetChanges
                                        }
                                        onSave={
                                            handleSaveScores
                                        }
                                    />
                                )}
                            </section>
                        </>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
