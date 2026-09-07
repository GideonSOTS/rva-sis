/**
 * Assessment Form Component
 *
 * Creates and edits Assessment records inside an already-selected context.
 * Academic Year and Term remain part of the internal context, but they are
 * only displayed to Admin users. Teachers only see Class, Subject and Quarter.
 */

import {
    useState,
} from "react";

import {
    useAuth,
} from "../../hooks/useAuth.js";


const ASSESSMENT_TYPES = [
    {
        value: "TEST",
        label: "Test",
    },
    {
        value: "ASSIGNMENT",
        label: "Assignment",
    },
    {
        value:
            "CONTINUOUS_ASSESSMENT",
        label:
            "Continuous Assessment",
    },
    {
        value: "EXAM",
        label: "Examination",
    },
];


// Displays and validates the simplified Assessment form.
export default function AssessmentForm({
    assessment,
    context,
    submitting,
    onSubmit,
    onCancel,
}) {
    const {
        user,
    } = useAuth();

    const isAdmin =
        user?.role ===
        "ADMIN";

    const editing =
        Boolean(
            assessment
        );

    const [
        name,
        setName,
    ] = useState(
        assessment?.name ??
        ""
    );

    const [
        type,
        setType,
    ] = useState(
        assessment?.type ??
        "TEST"
    );

    const [
        maxScore,
        setMaxScore,
    ] = useState(
        assessment?.maxScore ??
        ""
    );

    const [
        validationError,
        setValidationError,
    ] = useState("");


    // Validates the Assessment fields and sends the editable values to the parent page.
    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !name.trim() ||
            !type ||
            maxScore === ""
        ) {
            setValidationError(
                "Complete all required fields."
            );

            return;
        }

        const numericMaxScore =
            Number(
                maxScore
            );

        if (
            !Number.isFinite(
                numericMaxScore
            ) ||
            numericMaxScore <= 0
        ) {
            setValidationError(
                "Maximum score must be greater than zero."
            );

            return;
        }

        setValidationError("");

        onSubmit({
            name:
                name.trim(),

            type,

            maxScore:
                numericMaxScore,
        });
    }


    return (
        <form
            onSubmit={
                handleSubmit
            }
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
            <div className="mb-5">
                <h3 className="text-lg font-semibold text-gray-900">
                    {editing
                        ? "Edit Assessment"
                        : "Add Assessment"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    {editing
                        ? "Update the assessment details below."
                        : "Create an assessment for the selected context."}
                </p>
            </div>

            <div className="mb-5 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Assessment Context
                </p>

                <div
                    className={
                        isAdmin
                            ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
                            : "grid gap-3 sm:grid-cols-3"
                    }
                >
                    {isAdmin && (
                        <>
                            <div>
                                <p className="text-xs text-gray-500">
                                    Academic Year
                                </p>

                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {
                                        context.academicYearName
                                    }
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Term
                                </p>

                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {
                                        context.termName
                                    }
                                </p>
                            </div>
                        </>
                    )}

                    <div>
                        <p className="text-xs text-gray-500">
                            Class
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-900">
                            {
                                context.className
                            }
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Subject
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-900">
                            {
                                context.subjectName
                            }
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Quarter
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-900">
                            {
                                context.quarterName
                            }
                        </p>
                    </div>
                </div>
            </div>

            {validationError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {
                        validationError
                    }
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-3">
                <div>
                    <label
                        htmlFor="assessmentName"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Assessment Name
                    </label>

                    <input
                        id="assessmentName"
                        type="text"
                        value={
                            name
                        }
                        onChange={
                            (event) =>
                                setName(
                                    event.target.value
                                )
                        }
                        placeholder="Example: First Test"
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    />
                </div>

                <div>
                    <label
                        htmlFor="assessmentType"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Type
                    </label>

                    <select
                        id="assessmentType"
                        value={
                            type
                        }
                        onChange={
                            (event) =>
                                setType(
                                    event.target.value
                                )
                        }
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    >
                        {ASSESSMENT_TYPES.map(
                            (item) => (
                                <option
                                    key={
                                        item.value
                                    }
                                    value={
                                        item.value
                                    }
                                >
                                    {
                                        item.label
                                    }
                                </option>
                            )
                        )}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="assessmentMaxScore"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Maximum Score
                    </label>

                    <input
                        id="assessmentMaxScore"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={
                            maxScore
                        }
                        onChange={
                            (event) =>
                                setMaxScore(
                                    event.target.value
                                )
                        }
                        placeholder="20"
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    />
                </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
                <button
                    type="button"
                    onClick={
                        onCancel
                    }
                    disabled={
                        submitting
                    }
                    className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={
                        submitting
                    }
                    className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white disabled:opacity-50"
                >
                    {submitting
                        ? "Saving..."
                        : editing
                        ? "Save Changes"
                        : "Create Assessment"}
                </button>
            </div>
        </form>
    );
}
