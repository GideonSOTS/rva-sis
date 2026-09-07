/**
 * Enrollment Table Component
 *
 * Displays Enrollment records and permitted status actions. Academic period
 * details are visible to Admins only; Teachers see the operational student
 * and class information for their current assigned context.
 */

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Displays Enrollment records and allowed administrative actions.
export default function EnrollmentTable({
    enrollments,
    canManage,
    busyId,
    onStatusChange,
}) {
    const {
        user,
    } = useAuth();

    const isAdmin =
        user?.role ===
        "ADMIN";

    if (
        enrollments.length ===
        0
    ) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                <h3 className="font-semibold text-gray-800">
                    No Students Enrolled
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                    {isAdmin
                        ? "No Enrollment records exist for this Class and Term."
                        : "No Enrollment records exist for this Class."}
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
                                Admission No.
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Student
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Class
                            </th>

                            {isAdmin && (
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                    Term
                                </th>
                            )}

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Status
                            </th>

                            {canManage && (
                                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-gray-500">
                                    Actions
                                </th>
                            )}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {enrollments.map(
                            (enrollment) => (
                                <tr
                                    key={
                                        enrollment.id
                                    }
                                >
                                    <td className="px-4 py-4 text-sm font-medium">
                                        {
                                            enrollment
                                                .student
                                                ?.admissionNo ??
                                            "—"
                                        }
                                    </td>

                                    <td className="px-4 py-4">
                                        <p className="font-semibold text-gray-900">
                                            {
                                                enrollment
                                                    .student
                                                    ?.firstName ??
                                                ""
                                            }

                                            {" "}

                                            {
                                                enrollment
                                                    .student
                                                    ?.middleName ??
                                                ""
                                            }

                                            {" "}

                                            {
                                                enrollment
                                                    .student
                                                    ?.lastName ??
                                                ""
                                            }
                                        </p>
                                    </td>

                                    <td className="px-4 py-4 text-sm">
                                        {
                                            enrollment
                                                .class
                                                ?.name ??
                                            "—"
                                        }
                                    </td>

                                    {isAdmin && (
                                        <td className="px-4 py-4 text-sm">
                                            {
                                                enrollment
                                                    .term
                                                    ?.name ??
                                                "—"
                                            }
                                        </td>
                                    )}

                                    <td className="px-4 py-4">
                                        <span
                                            className={
                                                enrollment.status ===
                                                "ACTIVE"
                                                    ? "rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700"
                                                    : enrollment.status ===
                                                      "COMPLETED"
                                                    ? "rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700"
                                                    : "rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600"
                                            }
                                        >
                                            {
                                                enrollment.status
                                            }
                                        </span>
                                    </td>

                                    {canManage && (
                                        <td className="px-4 py-4">
                                            {enrollment.status ===
                                            "ACTIVE" ? (
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        disabled={
                                                            busyId ===
                                                            enrollment.id
                                                        }
                                                        onClick={() =>
                                                            onStatusChange(
                                                                enrollment,
                                                                "COMPLETED"
                                                            )
                                                        }
                                                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                    >
                                                        Complete
                                                    </button>

                                                    <button
                                                        type="button"
                                                        disabled={
                                                            busyId ===
                                                            enrollment.id
                                                        }
                                                        onClick={() =>
                                                            onStatusChange(
                                                                enrollment,
                                                                "WITHDRAWN"
                                                            )
                                                        }
                                                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                    >
                                                        Withdraw
                                                    </button>
                                                </div>
                                            ) : (
                                                <p className="text-right text-xs text-gray-400">
                                                    Final
                                                </p>
                                            )}
                                        </td>
                                    )}
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
