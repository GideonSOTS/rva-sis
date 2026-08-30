/**
 * Result Student Table Component
 *
 * Displays every enrolled student and the state of their
 * selected quarter result.
 *
 * Result states:
 * - Not Prepared
 * - Incomplete Draft
 * - Ready Draft
 * - Published
 */

import {
    formatResultPercentage,
    getResultState,
} from "../../utils/result.utils.js";


// Converts an internal result state into readable styling and text.
function getStatePresentation(
    state
) {
    const presentations = {
        NOT_PREPARED: {
            label:
                "Not Prepared",

            className:
                "bg-gray-100 text-gray-700",
        },

        INCOMPLETE: {
            label:
                "Incomplete",

            className:
                "bg-amber-100 text-amber-700",
        },

        READY: {
            label:
                "Ready",

            className:
                "bg-blue-100 text-blue-700",
        },

        PUBLISHED: {
            label:
                "Published",

            className:
                "bg-green-100 text-green-700",
        },
    };

    return presentations[
        state
    ];
}


// Displays result preparation status and actions for each student.
export default function ResultStudentTable({
    rows,
    busyEnrollmentId,
    onPrepare,
    onView,
}) {
    if (rows.length === 0) {
        return (
            <div className="p-10 text-center text-gray-500">
                No students match this view.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                            #
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                            Admission No.
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                            Student
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                            Status
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                            Average
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                            Grade
                        </th>

                        <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 bg-white">
                    {rows.map(
                        (
                            row,
                            index
                        ) => {
                            const state =
                                getResultState(
                                    row.result
                                );

                            const presentation =
                                getStatePresentation(
                                    state
                                );

                            const busy =
                                busyEnrollmentId ===
                                row.enrollment.id;

                            return (
                                <tr
                                    key={
                                        row.enrollment.id
                                    }
                                >
                                    <td className="px-4 py-3 text-sm text-gray-500">
                                        {
                                            index +
                                            1
                                        }
                                    </td>

                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">
                                        {
                                            row.enrollment
                                                .student
                                                .admissionNo
                                        }
                                    </td>

                                    <td className="px-4 py-3 font-medium text-gray-900">
                                        {
                                            row.studentName
                                        }
                                    </td>

                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${presentation.className}`}
                                        >
                                            {
                                                presentation.label
                                            }
                                        </span>
                                    </td>

                                    <td className="px-4 py-3 text-sm font-medium">
                                        {
                                            formatResultPercentage(
                                                row.result
                                                    ?.overallAverage
                                            )
                                        }
                                    </td>

                                    <td className="px-4 py-3 text-sm font-semibold">
                                        {
                                            row.result
                                                ?.overallGrade ??
                                            "—"
                                        }
                                    </td>

                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-2">
                                            {state !==
                                                "PUBLISHED" && (
                                                <button
                                                    type="button"
                                                    disabled={
                                                        busy
                                                    }
                                                    onClick={() =>
                                                        onPrepare(
                                                            row.enrollment
                                                        )
                                                    }
                                                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium disabled:opacity-50"
                                                >
                                                    {
                                                        busy
                                                            ? "Preparing..."
                                                            : row.result
                                                              ? "Refresh"
                                                              : "Prepare"
                                                    }
                                                </button>
                                            )}

                                            {row.result && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        onView(
                                                            row.result
                                                        )
                                                    }
                                                    className="rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white"
                                                >
                                                    View
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            );
                        }
                    )}
                </tbody>
            </table>
        </div>
    );
}
