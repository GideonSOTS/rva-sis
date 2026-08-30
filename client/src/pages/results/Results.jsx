/**
 * Results Management Page
 *
 * This page manages result preparation for an entire class.
 *
 * Workflow:
 *
 * Academic Year
 *      ↓
 * Term
 *      ↓
 * Class
 *      ↓
 * Quarter
 *      ↓
 * Load Enrollments + Existing Results
 *      ↓
 * Prepare / Refresh Results
 *      ↓
 * Review individual result
 *
 * FOURTH quarter is always presented as the Final Term Result.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import ResultContextFilters from
    "../../components/results/ResultContextFilters.jsx";

import ResultSummary from
    "../../components/results/ResultSummary.jsx";

import ResultStudentTable from
    "../../components/results/ResultStudentTable.jsx";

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
    getEnrollments,
} from "../../api/enrollments.api.js";

import {
    generateResult,
    getResults,
} from "../../api/results.api.js";

import {
    getQuarterLabel,
    getResultStudentName,
    getResultSummary,
} from "../../utils/result.utils.js";


// Coordinates class-wide cumulative result preparation and review.
export default function Results() {
    const navigate =
        useNavigate();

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
        quarter,
        setQuarter,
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
        loadingContext,
        setLoadingContext,
    ] = useState(true);

    const [
        loadingResults,
        setLoadingResults,
    ] = useState(false);

    const [
        preparingAll,
        setPreparingAll,
    ] = useState(false);

    const [
        busyEnrollmentId,
        setBusyEnrollmentId,
    ] = useState(null);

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


    const summary =
        useMemo(
            () =>
                getResultSummary(
                    rows
                ),
            [rows]
        );


    const visibleRows =
        useMemo(
            () => {
                const search =
                    searchTerm
                        .trim()
                        .toLowerCase();

                if (!search) {
                    return rows;
                }

                return rows.filter(
                    (row) =>
                        row.studentName
                            .toLowerCase()
                            .includes(
                                search
                            ) ||
                        row.enrollment
                            .student
                            .admissionNo
                            .toLowerCase()
                            .includes(
                                search
                            )
                );
            },
            [
                rows,
                searchTerm,
            ]
        );


    useEffect(() => {
        let cancelled =
            false;

        // Loads the main academic context required by the Results screen.
        async function loadInitialContext() {
            try {
                const [
                    yearResult,
                    classResult,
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
                    yearResult
                        .academicYears ??
                    [];

                setAcademicYears(
                    loadedYears
                );

                setClasses(
                    classResult
                        .classes ??
                    []
                );

                const currentYear =
                    loadedYears.find(
                        (year) =>
                            year.isCurrent
                    );

                if (currentYear) {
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
                        "Unable to load result context."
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
        if (!academicYearId) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads terms belonging to the currently selected academic year.
        async function loadTerms() {
            try {
                const result =
                    await getTerms({
                        academicYearId,
                        status:
                            "ACTIVE",
                    });

                if (cancelled) {
                    return;
                }

                const loadedTerms =
                    result.terms ??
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
                    currentTerm &&
                    !termId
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
                        "Unable to load terms."
                    );
                }
            }
        }

        loadTerms();

        return () => {
            cancelled = true;
        };
    }, [
        academicYearId,
        termId,
    ]);


    useEffect(() => {
        if (
            !academicYearId ||
            !termId ||
            !classId ||
            !quarter
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads the selected class roster and merges it with generated results.
        async function loadClassResults() {
            try {
                const [
                    enrollmentResult,
                    resultResponse,
                ] =
                    await Promise.all([
                        getEnrollments({
                            academicYearId,
                            termId,
                            classId,
                            status:
                                "ACTIVE",
                        }),

                        getResults({
                            termId,
                            classId,
                            quarter,
                        }),
                    ]);

                if (cancelled) {
                    return;
                }

                const enrollments =
                    enrollmentResult
                        .enrollments ??
                    [];

                const results =
                    resultResponse
                        .results ??
                    [];

                const resultMap =
                    new Map(
                        results.map(
                            (result) => [
                                result
                                    .enrollmentId,
                                result,
                            ]
                        )
                    );

                const nextRows =
                    enrollments
                        .map(
                            (
                                enrollment
                            ) => ({
                                enrollment,

                                studentName:
                                    getResultStudentName(
                                        enrollment.student
                                    ),

                                result:
                                    resultMap.get(
                                        enrollment.id
                                    ) ??
                                    null,
                            })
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
                        "Unable to load class results."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoadingResults(
                        false
                    );
                }
            }
        }

        loadClassResults();

        return () => {
            cancelled = true;
        };
    }, [
        academicYearId,
        termId,
        classId,
        quarter,
        refreshKey,
    ]);


    // Changes the academic year and resets all dependent result selections.
    function handleAcademicYearChange(
        event
    ) {
        setAcademicYearId(
            event.target.value
        );

        setTerms([]);
        setTermId("");
        setClassId("");
        setQuarter("");
        setRows([]);
        setSearchTerm("");
        setError("");
        setSuccess("");
    }


    // Changes the selected term and clears the class result context.
    function handleTermChange(
        event
    ) {
        setTermId(
            event.target.value
        );

        setClassId("");
        setQuarter("");
        setRows([]);
        setSearchTerm("");
        setError("");
        setSuccess("");
    }


    // Changes the selected class and clears the previously loaded quarter.
    function handleClassChange(
        event
    ) {
        setClassId(
            event.target.value
        );

        setQuarter("");
        setRows([]);
        setSearchTerm("");
        setError("");
        setSuccess("");
    }


    // Changes the reporting checkpoint and triggers loading of its class results.
    function handleQuarterChange(
        event
    ) {
        const value =
            event.target.value;

        setQuarter(
            value
        );

        setRows([]);
        setSearchTerm("");
        setError("");
        setSuccess("");

        if (value) {
            setLoadingResults(
                true
            );
        }
    }


    // Prepares or refreshes one student's cumulative result.
    async function handlePrepareResult(
        enrollment
    ) {
        try {
            setBusyEnrollmentId(
                enrollment.id
            );

            setError("");
            setSuccess("");

            const response =
                await generateResult({
                    enrollmentId:
                        enrollment.id,

                    quarter,
                });

            if (
                response.result
                    .isComplete
            ) {
                setSuccess(
                    `${getResultStudentName(
                        enrollment.student
                    )}'s result is ready for review.`
                );
            } else {
                setSuccess(
                    `${getResultStudentName(
                        enrollment.student
                    )}'s draft was prepared, but some assessment scores are still missing.`
                );
            }

            setLoadingResults(
                true
            );

            setRefreshKey(
                (current) =>
                    current + 1
            );
        } catch (
            prepareError
        ) {
            setError(
                prepareError.message ||
                "Unable to prepare result."
            );
        } finally {
            setBusyEnrollmentId(
                null
            );
        }
    }


    // Prepares or refreshes every unpublished student result in the class.
    async function handlePrepareAll() {
        const eligibleRows =
            rows.filter(
                (row) =>
                    row.result
                        ?.status !==
                    "PUBLISHED"
            );

        if (
            eligibleRows.length ===
            0
        ) {
            setSuccess(
                "There are no unpublished results to prepare."
            );

            return;
        }

        try {
            setPreparingAll(
                true
            );

            setError("");
            setSuccess("");

            const outcomes =
                await Promise.allSettled(
                    eligibleRows.map(
                        (row) =>
                            generateResult({
                                enrollmentId:
                                    row.enrollment
                                        .id,

                                quarter,
                            })
                    )
                );

            const successful =
                outcomes.filter(
                    (outcome) =>
                        outcome.status ===
                        "fulfilled"
                ).length;

            const failed =
                outcomes.length -
                successful;

            if (failed > 0) {
                setError(
                    `${successful} results prepared. ${failed} could not be prepared.`
                );
            } else {
                setSuccess(
                    `${successful} results prepared successfully.`
                );
            }

            setLoadingResults(
                true
            );

            setRefreshKey(
                (current) =>
                    current + 1
            );
        } finally {
            setPreparingAll(
                false
            );
        }
    }


    // Opens the detailed review screen for one generated student result.
    function handleViewResult(
        result
    ) {
        navigate(
            `/results/${result.id}`
        );
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                Results
                            </h2>

                            <p className="mt-1 text-sm text-gray-600">
                                Prepare, review and publish cumulative student results.
                            </p>
                        </div>

                        {quarter && (
                            <div className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white">
                                {
                                    getQuarterLabel(
                                        quarter
                                    )
                                }
                            </div>
                        )}
                    </header>

                    <ResultContextFilters
                        academicYears={
                            academicYears
                        }
                        terms={
                            terms
                        }
                        classes={
                            classes
                        }
                        academicYearId={
                            academicYearId
                        }
                        termId={
                            termId
                        }
                        classId={
                            classId
                        }
                        quarter={
                            quarter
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
                        onQuarterChange={
                            handleQuarterChange
                        }
                        loading={
                            loadingContext
                        }
                        disabled={
                            preparingAll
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

                    {!quarter && (
                        <section className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                            <h3 className="font-semibold text-gray-800">
                                Select a result checkpoint
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                Choose the academic year, term, class and quarter above.
                            </p>
                        </section>
                    )}

                    {quarter && (
                        <>
                            {quarter ===
                                "FOURTH" && (
                                <section className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                                    <h3 className="font-semibold text-blue-900">
                                        Final Term Result
                                    </h3>

                                    <p className="mt-1 text-sm text-blue-700">
                                        The 4th Quarter result includes all assessments from the 1st, 2nd, 3rd and 4th quarters.
                                    </p>
                                </section>
                            )}

                            <ResultSummary
                                summary={
                                    summary
                                }
                            />

                            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                                <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                                    <input
                                        type="search"
                                        value={
                                            searchTerm
                                        }
                                        onChange={
                                            (
                                                event
                                            ) =>
                                                setSearchTerm(
                                                    event
                                                        .target
                                                        .value
                                                )
                                        }
                                        placeholder="Search student or admission number..."
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 sm:max-w-sm"
                                    />

                                    <button
                                        type="button"
                                        onClick={
                                            handlePrepareAll
                                        }
                                        disabled={
                                            preparingAll ||
                                            loadingResults ||
                                            rows.length ===
                                                0
                                        }
                                        className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white disabled:opacity-50"
                                    >
                                        {
                                            preparingAll
                                                ? "Preparing Results..."
                                                : "Prepare All Results"
                                        }
                                    </button>
                                </div>

                                {loadingResults ? (
                                    <div className="p-10 text-center text-gray-500">
                                        Loading results...
                                    </div>
                                ) : rows.length ===
                                  0 ? (
                                    <div className="p-10 text-center">
                                        <h3 className="font-semibold text-gray-800">
                                            No active students found
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-500">
                                            There are no active enrollments for this class and term.
                                        </p>
                                    </div>
                                ) : (
                                    <ResultStudentTable
                                        rows={
                                            visibleRows
                                        }
                                        busyEnrollmentId={
                                            busyEnrollmentId
                                        }
                                        onPrepare={
                                            handlePrepareResult
                                        }
                                        onView={
                                            handleViewResult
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
