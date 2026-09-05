/**
 * System User Table
 *
 * Displays system accounts without exposing authentication
 * secrets such as password hashes.
 */


// Converts stored role values into readable labels.
function formatRole(
    role
) {
    if (
        role ===
        "ADMIN"
    ) {
        return "Administrator";
    }

    if (
        role ===
        "TEACHER"
    ) {
        return "Teacher";
    }

    return "Parent";
}


// Displays system user accounts.
export default function UserTable({
    users,
    loading,
}) {
    if (
        loading
    ) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Loading users...
            </div>
        );
    }


    if (
        users.length ===
        0
    ) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <h3 className="text-sm font-semibold text-slate-800">
                    No users found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    No system account matches the current filters.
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
                                User
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Role
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Phone
                            </th>

                            <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Created
                            </th>
                        </tr>
                    </thead>


                    <tbody className="divide-y divide-slate-100">
                        {users.map(
                            (
                                user
                            ) => (
                                <tr
                                    key={
                                        user.id
                                    }
                                    className="hover:bg-slate-50/70"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-sm font-semibold text-slate-700">
                                                {user.name
                                                    ?.charAt(
                                                        0
                                                    )
                                                    ?.toUpperCase()}
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-slate-900">
                                                    {
                                                        user.name
                                                    }
                                                </p>

                                                <p className="mt-0.5 text-xs text-slate-500">
                                                    {
                                                        user.email
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </td>


                                    <td className="px-4 py-4">
                                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                                            {
                                                formatRole(
                                                    user.role
                                                )
                                            }
                                        </span>
                                    </td>


                                    <td className="px-4 py-4 text-sm text-slate-600">
                                        {user
                                            .parentProfile
                                            ?.phone ||
                                            "—"}
                                    </td>


                                    <td className="px-5 py-4 text-sm text-slate-500">
                                        {new Date(
                                            user.createdAt
                                        ).toLocaleDateString()}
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
