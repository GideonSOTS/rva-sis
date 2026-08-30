/**
 * Score Entry Table Component
 *
 * This component displays students belonging to the assessment's class.
 *
 * Each row represents an Enrollment.
 *
 * Existing scores are labelled "Recorded".
 * Scores that have not yet been saved are labelled "New".
 *
 * This component does not communicate with the API directly.
 * The parent Scores page controls saving.
 */


// Displays editable score inputs for every student in the selected class.
export default function ScoreEntryTable({
    rows,
    maxScore,
    onScoreChange,
    disabled,
}) {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-4 py-3 text-left">
                            #
                        </th>

                        <th className="px-4 py-3 text-left">
                            Admission No.
                        </th>

                        <th className="px-4 py-3 text-left">
                            Student
                        </th>

                        <th className="px-4 py-3 text-left">
                            Score / {maxScore}
                        </th>

                        <th className="px-4 py-3 text-left">
                            Record
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {rows.map(
                        (row, index) => (
                            <tr
                                key={
                                    row.enrollmentId
                                }
                                className="border-t"
                            >
                                <td className="px-4 py-3">
                                    {index + 1}
                                </td>

                                <td className="px-4 py-3">
                                    {
                                        row.student
                                            .admissionNo
                                    }
                                </td>

                                <td className="px-4 py-3 font-medium">
                                    {
                                        row.studentName
                                    }
                                </td>

                                <td className="px-4 py-3">
                                    <input
                                        type="number"
                                        min="0"
                                        max={
                                            maxScore
                                        }
                                        step="0.01"
                                        value={
                                            row.score
                                        }
                                        disabled={
                                            disabled
                                        }
                                        onChange={
                                            (event) =>
                                                onScoreChange(
                                                    row.enrollmentId,
                                                    event
                                                        .target
                                                        .value
                                                )
                                        }
                                        className="w-28 rounded-md border px-3 py-2"
                                    />
                                </td>

                                <td className="px-4 py-3">
                                    {
                                        row.studentScoreId
                                            ? "Recorded"
                                            : "New"
                                    }
                                </td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    );
}
