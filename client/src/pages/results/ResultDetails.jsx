/**
 * Result Details Page
 *
 * Displays one student's full quarter Result.
 *
 * ADMIN:
 * - reviews Results
 * - refreshes draft calculations
 * - publishes completed Results
 *
 * TEACHER:
 * - reviews permitted Results
 * - refreshes permitted draft calculations
 *
 * PARENT:
 * - views published Results belonging only to linked children
 *
 * Published Results are locked official academic snapshots.
 */

import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import {
    useAuth,
} from "../../hooks/useAuth.js";

import {
    generateResult,
    getResultById,
    publishResult,
} from "../../api/results.api.js";

import {
    formatResultPercentage,
    getQuarterLabel,
    getResultStudentName,
} from "../../utils/result.utils.js";


// Extracts one Result from the API response.
//
// This accepts both:
// { result: {...} }
// and:
// { results: {...} }
//
// The second form is currently returned by the Result endpoint.
function extractResult(
    response
) {
    return (
        response?.result ??
        response?.results ??
        null
    );
}


// Displays and manages one detailed Student Result.
export default function ResultDetails() {
    const {
        id,
    } =
        useParams();

    const navigate =
        useNavigate();

    const {
        user,
    } =
        useAuth();


    const [
        result,
        setResult,
    ] =
        useState(
            null
        );


    const [
        loading,
        setLoading,
    ] =
        useState(
            true
        );


    const [
        working,
        setWorking,
    ] =
        useState(
            false
        );


    const [
        error,
        setError,
    ] =
        useState(
            ""
        );


    const [
        success,
        setSuccess,
    ] =
        useState(
            ""
        );


    useEffect(
        () => {
            let cancelled =
                false;


            // Loads the detailed Result identified
            // by the route parameter.
            async function loadResult() {
                try {
                    setLoading(
                        true
                    );

                    setError(
                        ""
                    );


                    const response =
                        await getResultById(
                            id
                        );


                    if (
                        !cancelled
                    ) {
                        setResult(
                            extractResult(
                                response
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
                            "Unable to load result."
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


            loadResult();


            return () => {
                cancelled =
                    true;
            };
        },
        [
            id,
        ]
    );


    // Returns the user to the appropriate Result screen.
    function handleBack() {
        if (
            user?.role ===
            "PARENT"
        ) {
            navigate(
                "/parent-portal"
            );

            return;
        }


        navigate(
            "/results"
        );
    }


    // Refreshes a draft Result using the Student's
    // latest Assessment scores.
    async function handleRefresh() {
        if (
            !result ||
            user?.role ===
                "PARENT"
        ) {
            return;
        }


        try {
            setWorking(
                true
            );

            setError(
                ""
            );

            setSuccess(
                ""
            );


            await generateResult({
                enrollmentId:
                    result.enrollmentId,

                quarter:
                    result.quarter,
            });


            const response =
                await getResultById(
                    id
                );


            setResult(
                extractResult(
                    response
                )
            );


            setSuccess(
                "Result calculations refreshed."
            );
        } catch (
            refreshError
        ) {
            setError(
                refreshError.message ||
                "Unable to refresh result."
            );
        } finally {
            setWorking(
                false
            );
        }
    }


    // Publishes a completed draft after explicit
    // Administrator confirmation.
    async function handlePublish() {
        if (
            !result ||
            user?.role !==
                "ADMIN"
        ) {
            return;
        }


        const label =
            result.quarter ===
            "FOURTH"
                ? "final term result"
                : "quarter result";


        const confirmed =
            window.confirm(
                `Publish this ${label}? Published results are treated as official records.`
            );


        if (
            !confirmed
        ) {
            return;
        }


        try {
            setWorking(
                true
            );

            setError(
                ""
            );

            setSuccess(
                ""
            );


            const response =
                await publishResult(
                    result.id
                );


            setResult(
                extractResult(
                    response
                )
            );


            setSuccess(
                response.message ||
                "Result published successfully."
            );
        } catch (
            publishError
        ) {
            setError(
                publishError.message ||
                "Unable to publish result."
            );
        } finally {
            setWorking(
                false
            );
        }
    }


    if (
        loading
    ) {
        return (
            <AppLayout>
                <main className="p-6">
                    Loading result...
                </main>
            </AppLayout>
        );
    }


    if (
        !result
    ) {
        return (
            <AppLayout>
                <main className="min-h-screen bg-gray-50 p-6">

                    <div className="mx-auto max-w-6xl">

                        <button
                            type="button"
                            onClick={
                                handleBack
                            }
                            className="mb-6 text-sm font-medium text-gray-600"
                        >
                            {user?.role ===
                            "PARENT"
                                ? "← Back to Parent Portal"
                                : "← Back to Results"}
                        </button>


                        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                            <p className="text-red-700">
                                {error ||
                                    "Result not found."}
                            </p>
                        </div>

                    </div>

                </main>
            </AppLayout>
        );
    }


    const student =
        result
            ?.enrollment
            ?.student;


    const subjects =
        Array.isArray(
            result.subjects
        )
            ? result.subjects
            : [];


    const incompleteSubjects =
        subjects.filter(
            (
                subject
            ) =>
                !subject.isComplete
        ).length;


    const isParent =
        user?.role ===
        "PARENT";


    return (
        <AppLayout>

            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">

                <div className="mx-auto max-w-6xl space-y-6">

                    {/* Navigation */}
                    <button
                        type="button"
                        onClick={
                            handleBack
                        }
                        className="text-sm font-medium text-gray-600"
                    >
                        {isParent
                            ? "← Back to Parent Portal"
                            : "← Back to Results"}
                    </button>


                    {/* Result identity */}
                    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">

                            <div>

                                <p className="text-sm font-medium text-gray-500">
                                    {getQuarterLabel(
                                        result.quarter
                                    )}
                                </p>


                                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                                    {getResultStudentName(
                                        student
                                    )}
                                </h2>


                                <p className="mt-2 text-sm leading-6 text-gray-500">

                                    {student
                                        ?.admissionNo ||
                                        "—"}

                                    {" • "}

                                    {result
                                        ?.enrollment
                                        ?.class
                                        ?.name ||
                                        "—"}

                                    {" • "}

                                    {result
                                        ?.enrollment
                                        ?.term
                                        ?.name ||
                                        "—"}

                                    {" • "}

                                    {result
                                        ?.enrollment
                                        ?.academicYear
                                        ?.name ||
                                        "—"}

                                </p>

                            </div>


                            <span
                                className={
                                    result.status ===
                                    "PUBLISHED"
                                        ? "w-fit rounded-full bg-green-100 px-3 py-1.5 text-sm font-semibold text-green-700"
                                        : "w-fit rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold text-amber-700"
                                }
                            >
                                {result.status}
                            </span>

                        </div>

                    </section>


                    {/* Final cumulative notice */}
                    {result.quarter ===
                        "FOURTH" && (
                        <section className="rounded-xl border border-blue-200 bg-blue-50 p-5">

                            <h3 className="font-semibold text-blue-900">
                                Final Cumulative Term Result
                            </h3>

                            <p className="mt-1 text-sm text-blue-700">
                                This result includes assessment performance from all four quarters of the term.
                            </p>

                        </section>
                    )}


                    {/* Error */}
                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                            {error}
                        </div>
                    )}


                    {/* Success */}
                    {success && (
                        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
                            {success}
                        </div>
                    )}


                    {/* Incomplete Result warning — staff only */}
                    {!isParent &&
                    !result.isComplete && (
                        <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">

                            <h3 className="font-semibold text-amber-900">
                                Result incomplete
                            </h3>

                            <p className="mt-1 text-sm text-amber-700">

                                {incompleteSubjects}{" "}

                                {incompleteSubjects ===
                                1
                                    ? "subject has"
                                    : "subjects have"}

                                {" "}
                                missing assessment scores. This result cannot be published yet.

                            </p>

                        </section>
                    )}


                    {/* Result summary */}
                    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                        <div className="rounded-xl border bg-white p-4">

                            <p className="text-sm text-gray-500">
                                Overall Average
                            </p>

                            <p className="mt-1 text-2xl font-bold">
                                {formatResultPercentage(
                                    result.overallAverage
                                )}
                            </p>

                        </div>


                        <div className="rounded-xl border bg-white p-4">

                            <p className="text-sm text-gray-500">
                                Overall Grade
                            </p>

                            <p className="mt-1 text-2xl font-bold">
                                {result.overallGrade ??
                                    "—"}
                            </p>

                        </div>


                        <div className="rounded-xl border bg-white p-4">

                            <p className="text-sm text-gray-500">
                                Subjects
                            </p>

                            <p className="mt-1 text-2xl font-bold">
                                {result.totalSubjects ??
                                    subjects.length}
                            </p>

                        </div>


                        <div className="rounded-xl border bg-white p-4">

                            <p className="text-sm text-gray-500">
                                Passed / Failed
                            </p>

                            <p className="mt-1 text-2xl font-bold">
                                {result.passedSubjects ??
                                    0}

                                {" / "}

                                {result.failedSubjects ??
                                    0}
                            </p>

                        </div>

                    </section>


                    {/* Subject breakdown */}
                    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                        <div className="border-b border-gray-200 p-4">

                            <h3 className="font-semibold text-gray-900">
                                Subject Breakdown
                            </h3>

                        </div>


                        {subjects.length ===
                        0 ? (
                            <div className="p-6 text-sm text-gray-500">
                                No subject results available.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">

                                <table className="min-w-full divide-y divide-gray-200">

                                    <thead className="bg-gray-50">

                                        <tr>

                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                                Subject
                                            </th>

                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                                Score
                                            </th>

                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                                Percentage
                                            </th>

                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                                Grade
                                            </th>

                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                                Remark
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody className="divide-y divide-gray-100">

                                        {subjects.map(
                                            (
                                                subjectResult
                                            ) => (
                                                <tr
                                                    key={
                                                        subjectResult.id
                                                    }
                                                >

                                                    <td className="px-4 py-3 font-medium">
                                                        {subjectResult
                                                            ?.subject
                                                            ?.name ||
                                                            "—"}
                                                    </td>


                                                    <td className="px-4 py-3">
                                                        {subjectResult.scoreEarned ??
                                                            "—"}

                                                        {" / "}

                                                        {subjectResult.maxScore ??
                                                            "—"}
                                                    </td>


                                                    <td className="px-4 py-3">
                                                        {formatResultPercentage(
                                                            subjectResult.percentage
                                                        )}
                                                    </td>


                                                    <td className="px-4 py-3 font-semibold">
                                                        {subjectResult.grade ??
                                                            "—"}
                                                    </td>


                                                    <td className="px-4 py-3">
                                                        {subjectResult.isComplete
                                                            ? subjectResult.remark ||
                                                                "—"
                                                            : `${subjectResult.missingAssessmentCount ?? 0} missing assessment score(s)`}
                                                    </td>

                                                </tr>
                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>
                        )}

                    </section>


                    {/* Staff-only draft controls */}
                    {!isParent &&
                    result.status !==
                        "PUBLISHED" && (
                        <section className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:justify-end">

                            <button
                                type="button"
                                onClick={
                                    handleRefresh
                                }
                                disabled={
                                    working
                                }
                                className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium disabled:opacity-50"
                            >
                                Refresh Calculations
                            </button>


                            {user?.role ===
                                "ADMIN" && (
                                <button
                                    type="button"
                                    onClick={
                                        handlePublish
                                    }
                                    disabled={
                                        working ||
                                        !result.isComplete
                                    }
                                    className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white disabled:opacity-50"
                                >
                                    {result.quarter ===
                                    "FOURTH"
                                        ? "Publish Final Term Result"
                                        : "Publish Result"}
                                </button>
                            )}

                        </section>
                    )}


                    {/* Published status */}
                    {result.status ===
                        "PUBLISHED" &&
                    (isParent ? (
                        <section className="rounded-xl border border-green-200 bg-green-50 p-4">

                            <p className="text-sm font-semibold text-green-800">
                                Published Result
                            </p>

                        </section>
                    ) : (
                        <section className="rounded-xl border border-green-200 bg-green-50 p-5">

                            <h3 className="font-semibold text-green-900">
                                Official Published Result
                            </h3>

                            <p className="mt-1 text-sm text-green-700">
                                This result is locked as an official academic snapshot.
                            </p>

                        </section>
                    ))}

                </div>

            </main>

        </AppLayout>
    );
}