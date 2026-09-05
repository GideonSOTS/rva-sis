/**
 * Teacher Assignment Table
 *
 * Displays Teacher ↔ Class assignments for the selected
 * Academic Year and Term.
 */


// Displays current teacher assignments and their remove action.
export default function TeacherAssignmentTable({
    assignments,
    loading,
    removingId,
    onRemove,
}) {
    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Loading teacher assignments...
            </div>
        );
    }


    if (
        assignments.length ===
        0
    ) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <h3 className="text-sm font-semibold text-slate-800">
                    No teacher assignments
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    No teacher has been assigned for the selected school period yet.
                </p>
            </div>
        );
    }


    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Teacher
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Phone
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Class
                            </th>

                            <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Action
                            </th>
                        </tr>
                    </thead>


                    <tbody className="divide-y divide-slate-100">
                        {assignments.map(
                            (
                                assignment
                            ) => (
                                <tr
                                    key={
                                        assignment.id
                                    }
                                    className="hover:bg-slate-50/70"
                                >
                                    <td className="px-5 py-4">
                                        <p className="text-sm font-semibold text-slate-900">
                                            {
                                                assignment.teacher.name
                                            }
                                        </p>

                                        <p className="mt-0.5 text-xs text-slate-500">
                                            {
                                                assignment.teacher.email
                                            }
                                        </p>
                                    </td>


                                    <td className="px-4 py-4 text-sm text-slate-600">
                                        {assignment.teacher.phone ||
                                            "—"}
                                    </td>


                                    <td className="px-4 py-4">
                                        <p className="text-sm font-medium text-slate-800">
                                            {
                                                assignment.class.name
                                            }
                                        </p>

                                        <p className="mt-0.5 text-xs text-slate-500">
                                            {
                                                assignment.class.level
                                            }
                                        </p>
                                    </td>


                                    <td className="px-5 py-4 text-right">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onRemove(
                                                    assignment
                                                )
                                            }
                                            disabled={
                                                removingId ===
                                                assignment.id
                                            }
                                            className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
                                        >
                                            {removingId ===
                                            assignment.id
                                                ? "Removing..."
                                                : "Remove"}
                                        </button>
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
