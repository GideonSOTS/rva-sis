/**
 * Score Entry Page
 *
 * This page provides the main frontend workflow for entering student scores.
 *
 * Workflow:
 *
 * Assessment selected
 *        ↓
 * Determine class + term
 *        ↓
 * Load active enrollments
 *        ↓
 * Load existing scores
 *        ↓
 * Merge students and scores into one table
 *        ↓
 * New marks → bulk POST
 * Existing marks → PATCH
 *
 * This prevents duplicate StudentScore records while still allowing
 * previously entered marks to be corrected.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import ScoreEntryTable from
    "../../components/scores/ScoreEntryTable.jsx";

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


// Converts an Assessment object into a readable dropdown label.
function getAssessmentLabel(
    assessment
) {
    const className =
        assessment.class?.name ??
        "Unknown class";

    const subjectName =
        assessment.subject?.name ??
        "Unknown subject";

    const termName =
        assessment.term?.name ??
        "Unknown term";

    return `${className} • ${subjectName} • ${assessment.name} • ${termName}`;
}


// Builds the student's full display name from their stored name fields.
function getStudentName(
    student
) {
    return [
        student.firstName,
        student.middleName,
        student.lastName,
    ]
        .filter(Boolean)
        .join(" ");
}


// Provides assessment selection, class loading, score entry, and score saving.
export default function Scores() {
    const [
        assessments,
        setAssessments,
    ] = useState([]);

    const [
        selectedAssessmentId,
        setSelectedAssessmentId,
    ] = useState("");

    const [
        rows,
        setRows,
    ] = useState([]);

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


    useEffect(() => {
        let cancelled =
            false;

        // Loads active assessments that are available for score entry.
        async function loadAssessments() {
            try {
                setLoadingAssessments(
                    true
                );

                setError("");

                const result =
                    await getAssessments({
                        status: "ACTIVE",
                    });

                if (!cancelled) {
                    setAssessments(
                        result.assessments ??
                        []
                    );
                }
            } catch (loadError) {
                if (!cancelled) {
                    setError(
                        loadError.message ||
                        "Unable to load assessments."
                    );
                }
            } finally {
                if (!cancelled) {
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
    if (!selectedAssessment) {
        return;
    }

    let cancelled =
        false;

    // ...

        // Loads the class roster and combines it with scores already stored.
        async function loadScoreSheet() {
            try {
                setLoadingSheet(
                    true
                );

                setError("");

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

                            status:
                                "ACTIVE",
                        }),

                        getStudentScores({
                            assessmentId:
                                selectedAssessment
                                    .id,
                        }),
                    ]);

                const enrollments =
                    enrollmentResult
                        .enrollments ??
                    [];

                const existingScores =
                    scoreResult
                        .studentScores ??
                    [];

                const scoreByEnrollmentId =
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
                                    scoreByEnrollmentId
                                        .get(
                                            enrollment
                                                .id
                                        );

                                const scoreValue =
                                    existingScore
                                        ? String(
                                            existingScore
                                                .score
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
                                        enrollment
                                            .student,

                                    studentName:
                                        getStudentName(
                                            enrollment
                                                .student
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
                                a.studentName
                                    .localeCompare(
                                        b.studentName
                                    )
                        );

                if (!cancelled) {
                    setRows(
                        nextRows
                    );
                }
            } catch (loadError) {
                if (!cancelled) {
                    setRows([]);

                    setError(
                        loadError.message ||
                        "Unable to load the score sheet."
                    );
                }
            } finally {
                if (!cancelled) {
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


    // Changes the selected assessment and clears messages from the previous one.
    function handleAssessmentChange(
    event
) {
    setSelectedAssessmentId(
        event.target.value
    );

    setRows([]);

    setError("");
    setSuccess("");
}


    // Updates one score inside React state before the user saves it.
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


    // Validates the visible score sheet before any API request is sent.
    function validateRowsForSave() {
        if (!selectedAssessment) {
            return "Select an assessment first.";
        }

        for (
            const row
            of rows
        ) {
            if (
                row.studentScoreId &&
                row.score === ""
            ) {
                return `Enter a score for ${row.studentName}. Existing scores cannot be cleared yet.`;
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
                numericScore < 0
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


    // Creates new marks and updates previously recorded marks in one Save action.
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

        const newRecords =
            rows
                .filter(
                    (row) =>
                        !row.studentScoreId &&
                        row.score !== ""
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

        const changedExistingRows =
            rows.filter(
                (row) =>
                    row.studentScoreId &&
                    row.score !== "" &&
                    Number(
                        row.score
                    ) !==
                    Number(
                        row.originalScore
                    )
            );

        if (
            newRecords.length === 0 &&
            changedExistingRows.length ===
            0
        ) {
            setError("");

            setSuccess(
                "No score changes to save."
            );

            return;
        }

        try {
            setSaving(true);

            setError("");
            setSuccess("");

            if (
                newRecords.length > 0
            ) {
                await createBulkStudentScores({
                    assessmentId:
                        selectedAssessment
                            .id,

                    records:
                        newRecords,
                });
            }

            if (
                changedExistingRows
                    .length > 0
            ) {
                await Promise.all(
                    changedExistingRows
                        .map(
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
                "Scores saved successfully."
            );

            setRefreshKey(
                (current) =>
                    current + 1
            );
        } catch (saveError) {
            setError(
                saveError.message ||
                "Unable to save scores."
            );

            // Refresh in case part of a mixed create/update operation succeeded.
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
            <section className="space-y-6">
                <div>
                    <h2 className="text-2xl font-semibold">
                        Score Entry
                    </h2>

                    <p className="mt-1 text-sm text-gray-600">
                        Select an assessment and enter the students' marks.
                    </p>
                </div>

                <div className="rounded-lg border bg-white p-4">
                    <label
                        htmlFor="assessmentId"
                        className="mb-2 block font-medium"
                    >
                        Assessment
                    </label>

                    <select
                        id="assessmentId"
                        value={
                            selectedAssessmentId
                        }
                        onChange={
                            handleAssessmentChange
                        }
                        disabled={
                            loadingAssessments ||
                            saving
                        }
                        className="w-full rounded-md border px-3 py-2"
                    >
                        <option value="">
                            {
                                loadingAssessments
                                    ? "Loading assessments..."
                                    : "Select assessment"
                            }
                        </option>

                        {assessments.map(
                            (
                                assessment
                            ) => (
                                <option
                                    key={
                                        assessment.id
                                    }
                                    value={
                                        assessment.id
                                    }
                                >
                                    {
                                        getAssessmentLabel(
                                            assessment
                                        )
                                    }
                                </option>
                            )
                        )}
                    </select>
                </div>

                {selectedAssessment && (
                    <div className="grid gap-4 rounded-lg border bg-white p-4 md:grid-cols-4">
                        <div>
                            <small>
                                Class
                            </small>

                            <p className="font-medium">
                                {
                                    selectedAssessment
                                        .class?.name
                                }
                            </p>
                        </div>

                        <div>
                            <small>
                                Subject
                            </small>

                            <p className="font-medium">
                                {
                                    selectedAssessment
                                        .subject?.name
                                }
                            </p>
                        </div>

                        <div>
                            <small>
                                Term
                            </small>

                            <p className="font-medium">
                                {
                                    selectedAssessment
                                        .term?.name
                                }
                            </p>
                        </div>

                        <div>
                            <small>
                                Maximum
                            </small>

                            <p className="font-medium">
                                {
                                    selectedAssessment
                                        .maxScore
                                }
                            </p>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="rounded-md border border-red-200 bg-red-50 p-3 text-red-700">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="rounded-md border border-green-200 bg-green-50 p-3 text-green-700">
                        {success}
                    </div>
                )}

                {selectedAssessment && (
                    <div className="rounded-lg border bg-white">
                        {loadingSheet ? (
                            <p className="p-4">
                                Loading score sheet...
                            </p>
                        ) : rows.length ===
                        0 ? (
                            <p className="p-4">
                                No active students are enrolled in this class and term.
                            </p>
                        ) : (
                            <>
                                <ScoreEntryTable
                                    rows={
                                        rows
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

                                <div className="flex justify-end border-t p-4">
                                    <button
                                        type="button"
                                        onClick={
                                            handleSaveScores
                                        }
                                        disabled={
                                            saving
                                        }
                                        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
                                    >
                                        {
                                            saving
                                                ? "Saving..."
                                                : "Save Scores"
                                        }
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </section>
        </AppLayout>
    );
}
