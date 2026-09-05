/**
 * Parent Table
 *
 * Displays registered parent accounts.
 *
 * The table deliberately avoids edit/delete actions because those
 * operations are not currently supported by the verified backend.
 */


// Displays the Parent directory and allows a parent to be inspected.
export default function ParentTable({
    parents = [],
    selectedParentId = null,
    onViewParent,
}) {
    if (
        parents.length ===
        0
    ) {
        return (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 px-5 py-10 text-center">
                <p className="text-sm font-medium text-slate-700">
                    No parents found
                </p>

                <p className="mt-1 text-xs text-slate-500">
                    Registered parent accounts will appear here.
                </p>
            </div>
        );
    }


    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white/80">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50/80">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Parent
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Email
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Phone
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Profile
                            </th>

                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {parents.map(
                            (
                                parent
                            ) => {
                                const selected =
                                    Number(
                                        selectedParentId
                                    ) ===
                                    Number(
                                        parent.id
                                    );

                                return (
                                    <tr
                                        key={
                                            parent.id
                                        }
                                        className={
                                            selected
                                                ? "bg-slate-100/80"
                                                : "hover:bg-slate-50/70"
                                        }
                                    >
                                        <td className="px-4 py-3">
                                            <p className="text-sm font-medium text-slate-900">
                                                {
                                                    parent.name
                                                }
                                            </p>

                                            <p className="mt-0.5 text-xs text-slate-400">
                                                Parent ID:{" "}
                                                {
                                                    parent.id
                                                }
                                            </p>
                                        </td>


                                        <td className="px-4 py-3 text-sm text-slate-600">
                                            {
                                                parent.email
                                            }
                                        </td>


                                        <td className="px-4 py-3 text-sm text-slate-600">
                                            {parent
                                                .parentProfile
                                                ?.phone ||
                                                "—"}
                                        </td>


                                        <td className="px-4 py-3">
                                            {parent.parentProfile ? (
                                                <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                    Available
                                                </span>
                                            ) : (
                                                <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                                                    Incomplete
                                                </span>
                                            )}
                                        </td>


                                        <td className="px-4 py-3 text-right">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onViewParent(
                                                        parent
                                                    )
                                                }
                                                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
                                            >
                                                {selected
                                                    ? "Refresh Wards"
                                                    : "View Wards"}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            }
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
