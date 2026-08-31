/**
 * Score Entry Page
 *
 * This page coordinates the teacher's digital scorebook.
 *
 * Academic context now comes from authoritative resources:
 *
 * Academic Years API
 *       ↓
 * Terms API
 *       ↓
 * Classes API
 *       ↓
 * Class Subjects API
 *       ↓
 * Assessments API
 *
 * This prevents academic periods from disappearing when they do
 * not yet contain assessments.
 *
 * Assessment is deliberately the final selection because scores
 * can only be entered against an existing assessment.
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
    getAcademicYears,
} from "../../api/academicYears.api.js";

import {
    getTerms,
} from "../../api/terms.api.js";

import {
    getClasses,
    getClassSubjects,
} from "../../api/classes.api.js";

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
} from "../../utils/scoreEntry.utils.js";


// Provides the complete score-entry interface and coordinates its API requests.
export default function Scores() {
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
        subjects,
        setSubjects,
    ] = useState([]);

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
        loadingContext,
        setLoadingContext,
    ] = useState(true);

    const [
        loadingTerms,
        setLoadingTerms,
    ] = useState(false);

    const [
        loadingSubjects,
        setLoadingSubjects,
    ] = useState(false);

    const [
        loadingAssessments,
        setLoadingAssessments,
    ] = useState(false);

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


    const selectedAssessment =
        useMemo(
            () =>
                assessments.find(
                    (assessment) =>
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


    const selectedTerm =
        useMemo(
            () =>
                terms.find(
                    (term) =>
                        String(
                            term.id
                        ) ===
                        String(
                            selectedTermId
                        )
                ) ?? null,
            [
                terms,
                selectedTermId,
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

                        const admissionNo =
                            row.student
                                .admissionNo ??
                            "";

                        const matchesSearch =
                            !normalizedSearch ||
                            row.studentName
                                .toLowerCase()
                                .includes(
                                    normalizedSearch
                                ) ||
                            admissionNo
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

        // Loads academic years and classes independently of assessment records.
        async function loadInitialContext() {
            try {
                const [
                    yearResponse,
                    classResponse,
                ] =
                    await Promise.all([
                        getAcademicYears({
                            status:
                                "ACTIVE",
                        }),

                        getClasses({
                            status:
                                "ACTIVE",
                        }),
                    ]);

                if (cancelled) {
                    return;
                }

                const loadedYears =
                    yearResponse
                        .academicYears ??
                    [];

                setAcademicYears(
                    loadedYears
                );

                setClasses(
                    classResponse
                        .classes ??
                    []
                );

                const currentYear =
                    loadedYears.find(
                        (year) =>
                            year.isCurrent
                    );

                if (currentYear) {
                    setSelectedAcademicYearId(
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
                        "Unable to load academic context."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoadingContext(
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
            !selectedAcademicYearId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads every term belonging to the selected academic year, including archived terms.
        async function loadTerms() {
            try {
                setLoadingTerms(
                    true
                );

                const response =
                    await getTerms({
                        academicYearId:
                            selectedAcademicYearId,
                    });

                if (cancelled) {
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

                if (currentTerm) {
                    setSelectedTermId(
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
                        "Unable to load terms."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoadingTerms(
                        false
                    );
                }
            }
        }

        loadTerms();

        return () => {
            cancelled = true;
        };
    }, [
        selectedAcademicYearId,
    ]);


    useEffect(() => {
        if (
            !selectedClassId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads the subjects officially assigned to the selected class.
        async function loadClassSubjects() {
            try {
                setLoadingSubjects(
                    true
                );

                const response =
                    await getClassSubjects(
                        selectedClassId
                    );

                if (cancelled) {
                    return;
                }

                const loadedSubjects =
                    (
                        response.subjects ??
                        []
                    )
                        .map(
                            (classSubject) =>
                                classSubject.subject
                        )
                        .filter(Boolean);

                setSubjects(
                    loadedSubjects
                );
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load class subjects."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoadingSubjects(
                        false
                    );
                }
            }
        }

        loadClassSubjects();

        return () => {
            cancelled = true;
        };
    }, [
        selectedClassId,
    ]);


    useEffect(() => {
        if (
            !selectedTermId ||
            !selectedClassId ||
            !selectedSubjectId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads only assessments matching the selected term, class and subject.
        async function loadAssessments() {
            try {
                setLoadingAssessments(
                    true
                );

                const response =
                    await getAssessments({
                        termId:
                            selectedTermId,

                        classId:
                            selectedClassId,

                        subjectId:
                            selectedSubjectId,

                        status:
                            "ACTIVE",
                    });

                if (cancelled) {
                    return;
                }

                setAssessments(
                    response.assessments ??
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
    }, [
        selectedTermId,
        selectedClassId,
        selectedSubjectId,
    ]);


    useEffect(() => {
        if (
            !selectedAssessment
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads the assessment roster and merges existing score records into it.
        async function loadScoreSheet() {
            try {
                const [
                    enrollmentResponse,
                    scoreResponse,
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
                    enrollmentResponse
                        .enrollments ??
                    [];

                const existingScores =
                    scoreResponse
                        .studentScores ??
                    [];

                const scoreMap =
                    new Map(
                        existingScores.map(
                            (studentScore) => [
                                studentScore
                                    .enrollmentId,

                                studentScore,
                            ]
                        )
                    );

                const nextRows =
                    enrollments
                        .map(
                            (enrollment) => {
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

        // Warns before refreshing or closing the page while score changes remain unsaved.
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


    // Confirms whether unsaved score changes may safely be discarded.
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


    // Clears temporary score-sheet state without changing academic master data.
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


    // Changes academic year and resets all lower academic selections.
    function handleAcademicYearChange(
        event
    ) {
        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedAcademicYearId(
            event.target.value
        );

        setTerms([]);
        setSubjects([]);
        setAssessments([]);

        setSelectedTermId("");
        setSelectedClassId("");
        setSelectedSubjectId("");
        setSelectedAssessmentId("");
    }


    // Changes term and resets selections that depend on that term.
    function handleTermChange(
        event
    ) {
        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedTermId(
            event.target.value
        );

        setSelectedClassId("");
        setSelectedSubjectId("");
        setSelectedAssessmentId("");

        setSubjects([]);
        setAssessments([]);
    }


    // Changes class and resets its subject and assessment selections.
    function handleClassChange(
        event
    ) {
        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedClassId(
            event.target.value
        );

        setSelectedSubjectId("");
        setSelectedAssessmentId("");

        setSubjects([]);
        setAssessments([]);
    }


    // Changes subject and clears any assessment from the previous subject.
    function handleSubjectChange(
        event
    ) {
        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        setSelectedSubjectId(
            event.target.value
        );

        setSelectedAssessmentId("");
        setAssessments([]);
    }


    // Changes the selected assessment and prepares its score sheet for loading.
    function handleAssessmentChange(
        event
    ) {
        if (
            !confirmDiscardChanges()
        ) {
            return;
        }

        clearScoreSheet();

        const value =
            event.target.value;

        setSelectedAssessmentId(
            value
        );

        if (value) {
            setLoadingSheet(
                true
            );
        }
    }


    // Updates one score locally while the teacher is editing the sheet.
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


    // Updates the student-search text used to filter the visible score table.
    function handleSearchChange(
        event
    ) {
        setSearchTerm(
            event.target.value
        );
    }


    // Changes the current score-table status filter.
    function handleViewFilterChange(
        filter
    ) {
        setViewFilter(
            filter
        );
    }


    // Restores saved values and removes unsaved new values from the score sheet.
    function handleResetChanges() {
        if (
            !hasUnsavedChanges
        ) {
            return;
        }

        if (
            !window.confirm(
                "Reset all unsaved score changes?"
            )
        ) {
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


    // Validates visible score values before any write request reaches the API.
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
                return `A saved score for ${row.studentName} cannot be cleared.`;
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


    // Saves new scores in bulk and patches previously stored scores that changed.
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
                            Select an academic period, subject and assessment to enter marks.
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
                            assessments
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
                        loadingContext={
                            loadingContext
                        }
                        loadingTerms={
                            loadingTerms
                        }
                        loadingSubjects={
                            loadingSubjects
                        }
                        loadingAssessments={
                            loadingAssessments
                        }
                        disabled={
                            saving
                        }
                    />

                    {selectedTerm
                        ?.status ===
                        "ARCHIVED" && (
                        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                            This term is archived. You are viewing an older academic period.
                        </div>
                    )}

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

                    {!selectedAssessment && (
                        <section className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                            <h3 className="font-semibold text-gray-800">
                                Select an assessment
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                If no assessment appears after choosing a term, class and subject, create the assessment first.
                            </p>
                        </section>
                    )}

                    {selectedAssessment && (
                        <>
                            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                                <p className="text-sm font-medium text-gray-500">
                                    Current Assessment
                                </p>

                                <h3 className="mt-2 text-xl font-bold text-gray-900">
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
                                    {" • Maximum "}
                                    {
                                        selectedAssessment
                                            .maxScore
                                    }
                                </p>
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
                                    <div className="p-10 text-center text-gray-500">
                                        No active students are enrolled for this academic context.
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
