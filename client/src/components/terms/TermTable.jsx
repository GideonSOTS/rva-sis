/**
 * Term Table Component
 *
 * Displays the three school Terms and their administrative state.
 *
 * Existing Enrollment and Assessment counts are shown because they
 * help administrators understand whether a Term already contains
 * academic records before changing its status.
 */


// Formats a stored date into a readable administrative date.
function formatDate(
    value
) {
    return new Date(
        value
    ).toLocaleDateString(
        undefined,
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );
}


// Displays Terms with edit, current, archive and restore controls.
export default function TermTable({
    academicYear,
    terms,
    busyId,
    onEdit,
    onMakeCurrent,
    onChangeStatus,
}) {
    if (
        terms.length ===
        0
    ) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                <h3 className="font-semibold text-gray-800">
                    No Terms Configured
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Add First Term, Second Term and Third Term for this Academic Year.
                </p>
            </div>
        );
    }

    return (
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Term
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Date Range
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Enrollments
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Assessments
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Status
                            </th>

                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {terms.map(
                            (term) => {
                                const busy =
                                    busyId ===
                                    term.id;

                                return (
                                    <tr
                                        key={
                                            term.id
                                        }
                                    >
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold">
                                                    {
                                                        term.name
                                                    }
                                                </span>

                                                {term.isCurrent && (
                                                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {formatDate(
                                                term.startDate
                                            )}
                                            {" — "}
                                            {formatDate(
                                                term.endDate
                                            )}
                                        </td>

                                        <td className="px-4 py-4 text-sm">
                                            {
                                                term._count
                                                    ?.enrollments ??
                                                0
                                            }
                                        </td>

                                        <td className="px-4 py-4 text-sm">
                                            {
                                                term._count
                                                    ?.assessments ??
                                                0
                                            }
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={
                                                    term.status ===
                                                    "ACTIVE"
                                                        ? "rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700"
                                                        : "rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600"
                                                }
                                            >
                                                {
                                                    term.status
                                                }
                                            </span>
                                        </td>

                                        <td className="px-4 py-4">
                                            <div className="flex flex-wrap justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        onEdit(
                                                            term
                                                        )
                                                    }
                                                    disabled={
                                                        busy
                                                    }
                                                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                >
                                                    Edit
                                                </button>

                                                {!term.isCurrent &&
                                                    term.status ===
                                                        "ACTIVE" &&
                                                    academicYear.isCurrent && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onMakeCurrent(
                                                                    term
                                                                )
                                                            }
                                                            disabled={
                                                                busy
                                                            }
                                                            className="rounded-lg border border-blue-300 px-3 py-2 text-sm font-medium text-blue-700"
                                                        >
                                                            Make Current
                                                        </button>
                                                    )}

                                                {term.status ===
                                                "ARCHIVED" ? (
                                                    academicYear.status ===
                                                        "ACTIVE" && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onChangeStatus(
                                                                    term,
                                                                    "ACTIVE"
                                                                )
                                                            }
                                                            disabled={
                                                                busy
                                                            }
                                                            className="rounded-lg border border-green-300 px-3 py-2 text-sm font-medium text-green-700"
                                                        >
                                                            Restore
                                                        </button>
                                                    )
                                                ) : (
                                                    !term.isCurrent && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onChangeStatus(
                                                                    term,
                                                                    "ARCHIVED"
                                                                )
                                                            }
                                                            disabled={
                                                                busy
                                                            }
                                                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                        >
                                                            Archive
                                                        </button>
                                                    )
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
        </section>
    );
}
