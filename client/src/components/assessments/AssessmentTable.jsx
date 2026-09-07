/**
 * Assessment Table Component
 *
 * Displays Assessment records and available actions. Academic Year and Term
 * details remain visible to Admins, while Teachers only see the Class-level
 * context they need for their assigned work.
 */

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Converts backend Assessment type values into readable labels.
function formatAssessmentType(
    type
) {
    const labels = {
        TEST: "Test",
        ASSIGNMENT:
            "Assignment",
        CONTINUOUS_ASSESSMENT:
            "Continuous Assessment",
        EXAM:
            "Examination",
    };

    return (
        labels[type] ??
        type
    );
}


// Converts backend quarter values into readable reporting labels.
function formatQuarter(
    quarter
) {
    const labels = {
        FIRST:
            "1st Quarter",
        SECOND:
            "2nd Quarter",
        THIRD:
            "3rd Quarter",
        FOURTH:
            "4th Quarter",
    };

    return (
        labels[quarter] ??
        "Unassigned"
    );
}


// Displays Assessment records and available actions.
export default function AssessmentTable({
    assessments,
    busyId,
    canManage,
    onEdit,
    onArchive,
}) {
    const {
        user,
    } = useAuth();

    const isAdmin =
        user?.role ===
        "ADMIN";

    if (
        assessments.length ===
        0
    ) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                <h3 className="font-semibold text-gray-800">
                    No Assessments Found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                    No assessments match the selected context.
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
                                Assessment
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Class Context
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Type
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Quarter
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-500">
                                Maximum
                            </th>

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
                        {assessments.map(
                            (assessment) => (
                                <tr
                                    key={
                                        assessment.id
                                    }
                                >
                                    <td className="px-4 py-4">
                                        <p className="font-semibold text-gray-900">
                                            {
                                                assessment.name
                                            }
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {
                                                assessment
                                                    .subject
                                                    ?.name ??
                                                "Unknown subject"
                                            }
                                        </p>
                                    </td>

                                    <td className="px-4 py-4 text-sm text-gray-600">
                                        <p>
                                            {
                                                assessment
                                                    .class
                                                    ?.name ??
                                                "—"
                                            }
                                        </p>

                                        {isAdmin && (
                                            <p className="mt-1 text-xs text-gray-500">
                                                {
                                                    assessment
                                                        .term
                                                        ?.name ??
                                                    "—"
                                                }

                                                {" • "}

                                                {
                                                    assessment
                                                        .term
                                                        ?.academicYear
                                                        ?.name ??
                                                    "—"
                                                }
                                            </p>
                                        )}
                                    </td>

                                    <td className="px-4 py-4 text-sm">
                                        {
                                            formatAssessmentType(
                                                assessment.type
                                            )
                                        }
                                    </td>

                                    <td className="px-4 py-4 text-sm">
                                        {
                                            formatQuarter(
                                                assessment.quarter
                                            )
                                        }
                                    </td>

                                    <td className="px-4 py-4 text-sm font-semibold">
                                        {
                                            assessment.maxScore
                                        }
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className={
                                                assessment.status ===
                                                "ACTIVE"
                                                    ? "rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700"
                                                    : "rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600"
                                            }
                                        >
                                            {
                                                assessment.status
                                            }
                                        </span>
                                    </td>

                                    {canManage && (
                                        <td className="px-4 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        onEdit(
                                                            assessment
                                                        )
                                                    }
                                                    disabled={
                                                        busyId ===
                                                        assessment.id
                                                    }
                                                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                >
                                                    Edit
                                                </button>

                                                {assessment.status !==
                                                    "ARCHIVED" && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            onArchive(
                                                                assessment
                                                            )
                                                        }
                                                        disabled={
                                                            busyId ===
                                                            assessment.id
                                                        }
                                                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium"
                                                    >
                                                        Archive
                                                    </button>
                                                )}
                                            </div>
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
