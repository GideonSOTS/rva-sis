/**
 * Student Table Component
 *
 * Displays Student records with:
 * - profile navigation
 * - edit action
 * - archive action
 *
 * Student deletion is represented as Archive because historical
 * Enrollment, Attendance and Score records must remain intact.
 */

import {
    Link,
} from "react-router-dom";


// Formats a Student's complete name while avoiding unwanted "undefined" text.
function getStudentName(
    student
) {
    return [
        student.firstName,
        student.middleName,
        student.lastName,
    ]
        .filter(Boolean)
        .join(" ");
}


// Displays Student records and administrative actions.
export default function StudentTable({
    students,
    canManage,
    busyId,
    onEdit,
    onArchive,
}) {
    if (
        students.length ===
        0
    ) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                <h3 className="font-semibold text-gray-800">
                    No Students Found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                    No Student records match the current search or filter.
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
                                Gender
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Date of Birth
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
                        {students.map(
                            (student) => (
                                <tr
                                    key={
                                        student.id
                                    }
                                >
                                    <td className="px-4 py-4 text-sm font-semibold text-gray-700">
                                        {
                                            student.admissionNo
                                        }
                                    </td>

                                    <td className="px-4 py-4">
                                        <Link
                                            to={`/students/${student.id}`}
                                            className="font-semibold text-gray-900 hover:underline"
                                        >
                                            {
                                                getStudentName(
                                                    student
                                                )
                                            }
                                        </Link>

                                        <p className="mt-1 text-xs text-gray-500">
                                            View profile and parents
                                        </p>
                                    </td>

                                    <td className="px-4 py-4 text-sm">
                                        {
                                            student.gender
                                        }
                                    </td>

                                    <td className="px-4 py-4 text-sm">
                                        {student.dateOfBirth
                                            ? new Date(
                                                  student.dateOfBirth
                                              ).toLocaleDateString()
                                            : "—"}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className={
                                                student.status ===
                                                "ACTIVE"
                                                    ? "rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700"
                                                    : "rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600"
                                            }
                                        >
                                            {
                                                student.status
                                            }
                                        </span>
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex justify-end gap-2">
                                            <Link
                                                to={`/students/${student.id}`}
                                                className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                            >
                                                View
                                            </Link>

                                            {canManage &&
                                                student.status !==
                                                    "ARCHIVED" && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onEdit(
                                                                    student
                                                                )
                                                            }
                                                            disabled={
                                                                busyId ===
                                                                student.id
                                                            }
                                                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onArchive(
                                                                    student
                                                                )
                                                            }
                                                            disabled={
                                                                busyId ===
                                                                student.id
                                                            }
                                                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                        >
                                                            Archive
                                                        </button>
                                                    </>
                                                )}
                                        </div>
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}