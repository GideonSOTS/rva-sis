/**
 * Academic Year Table Component
 *
 * Displays school sessions and their management actions.
 *
 * Admin actions:
 * - edit
 * - make current
 * - archive
 * - restore
 */


// Formats a stored date into a readable school administration date.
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


// Displays Academic Year records and administrative actions.
export default function AcademicYearTable({
    academicYears,
    busyId,
    onEdit,
    onMakeCurrent,
    onChangeStatus,
}) {
    if (
        academicYears.length ===
        0
    ) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                <h3 className="font-semibold text-gray-800">
                    No Academic Years Yet
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Create the school's first academic session.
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
                                Academic Year
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Date Range
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Terms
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
                        {academicYears.map(
                            (year) => {
                                const busy =
                                    busyId ===
                                    year.id;

                                return (
                                    <tr
                                        key={
                                            year.id
                                        }
                                    >
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-gray-900">
                                                    {
                                                        year.name
                                                    }
                                                </span>

                                                {year.isCurrent && (
                                                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {formatDate(
                                                year.startDate
                                            )}
                                            {" — "}
                                            {formatDate(
                                                year.endDate
                                            )}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {
                                                year.terms
                                                    ?.length ??
                                                0
                                            }
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={
                                                    year.status ===
                                                    "ACTIVE"
                                                        ? "rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700"
                                                        : "rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600"
                                                }
                                            >
                                                {
                                                    year.status
                                                }
                                            </span>
                                        </td>

                                        <td className="px-4 py-4">
                                            <div className="flex flex-wrap justify-end gap-2">
                                                <button
                                                    type="button"
                                                    disabled={
                                                        busy
                                                    }
                                                    onClick={() =>
                                                        onEdit(
                                                            year
                                                        )
                                                    }
                                                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                >
                                                    Edit
                                                </button>

                                                {!year.isCurrent &&
                                                    year.status ===
                                                        "ACTIVE" && (
                                                        <button
                                                            type="button"
                                                            disabled={
                                                                busy
                                                            }
                                                            onClick={() =>
                                                                onMakeCurrent(
                                                                    year
                                                                )
                                                            }
                                                            className="rounded-lg border border-blue-300 px-3 py-2 text-sm font-medium text-blue-700"
                                                        >
                                                            Make Current
                                                        </button>
                                                    )}

                                                {year.status ===
                                                "ARCHIVED" ? (
                                                    <button
                                                        type="button"
                                                        disabled={
                                                            busy
                                                        }
                                                        onClick={() =>
                                                            onChangeStatus(
                                                                year,
                                                                "ACTIVE"
                                                            )
                                                        }
                                                        className="rounded-lg border border-green-300 px-3 py-2 text-sm font-medium text-green-700"
                                                    >
                                                        Restore
                                                    </button>
                                                ) : (
                                                    !year.isCurrent && (
                                                        <button
                                                            type="button"
                                                            disabled={
                                                                busy
                                                            }
                                                            onClick={() =>
                                                                onChangeStatus(
                                                                    year,
                                                                    "ARCHIVED"
                                                                )
                                                            }
                                                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700"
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
