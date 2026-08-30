/**
 * Score Entry Table Component
 *
 * This component acts as the teacher's digital mark book.
 *
 * Each row represents one student Enrollment.
 *
 * Score states:
 * - Missing: no score entered.
 * - New: entered locally but never saved.
 * - Saved: stored in the database and unchanged.
 * - Changed: stored previously but edited locally.
 *
 * The table does not make API calls directly.
 */

import {
    getScoreRowStatus,
    SCORE_ROW_STATUS,
} from "../../utils/scoreEntry.utils.js";


// Converts a row state into readable interface text and styling.
function getStatusPresentation(
    status
) {
    const presentations = {
        [SCORE_ROW_STATUS.MISSING]:
            {
                label:
                    "Missing",

                className:
                    "bg-gray-100 text-gray-600",
            },

        [SCORE_ROW_STATUS.NEW]:
            {
                label:
                    "New",

                className:
                    "bg-blue-100 text-blue-700",
            },

        [SCORE_ROW_STATUS.SAVED]:
            {
                label:
                    "Saved",

                className:
                    "bg-green-100 text-green-700",
            },

        [SCORE_ROW_STATUS.CHANGED]:
            {
                label:
                    "Changed",

                className:
                    "bg-amber-100 text-amber-700",
            },
    };

    return presentations[
        status
    ];
}


// Displays editable scores for the students currently visible in the score sheet.
export default function ScoreEntryTable({
    rows,
    maxScore,
    onScoreChange,
    disabled,
}) {
    if (rows.length === 0) {
        return (
            <div className="p-8 text-center">
                <p className="font-medium text-gray-700">
                    No students match this view.
                </p>

                <p className="mt-1 text-sm text-gray-500">
                    Change the search or filter to see more students.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            #
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Admission No.
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Student
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Score
                        </th>

                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Status
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 bg-white">
                    {rows.map(
                        (
                            row,
                            index
                        ) => {
                            const status =
                                getScoreRowStatus(
                                    row
                                );

                            const presentation =
                                getStatusPresentation(
                                    status
                                );

                            return (
                                <tr
                                    key={
                                        row.enrollmentId
                                    }
                                    className={
                                        status ===
                                            SCORE_ROW_STATUS.CHANGED ||
                                        status ===
                                            SCORE_ROW_STATUS.NEW
                                            ? "bg-amber-50/30"
                                            : ""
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
                                            row
                                                .student
                                                .admissionNo
                                        }
                                    </td>

                                    <td className="px-4 py-3">
                                        <p className="font-medium text-gray-900">
                                            {
                                                row.studentName
                                            }
                                        </p>
                                    </td>

                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                min="0"
                                                max={
                                                    maxScore
                                                }
                                                step="0.01"
                                                inputMode="decimal"
                                                value={
                                                    row.score
                                                }
                                                disabled={
                                                    disabled
                                                }
                                                onChange={
                                                    (
                                                        event
                                                    ) =>
                                                        onScoreChange(
                                                            row.enrollmentId,
                                                            event
                                                                .target
                                                                .value
                                                        )
                                                }
                                                className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-right font-medium focus:border-gray-700 focus:outline-none"
                                            />

                                            <span className="text-sm text-gray-400">
                                                /
                                                {
                                                    maxScore
                                                }
                                            </span>
                                        </div>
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
                                </tr>
                            );
                        }
                    )}
                </tbody>
            </table>
        </div>
    );
}
