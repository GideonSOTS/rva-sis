/**
 * Academic Year Form Component
 *
 * Used for both creating and editing Academic Years.
 *
 * The form collects:
 * - session name
 * - starting date
 * - ending date
 * - whether a newly created session should immediately become current
 */

import {
    useState,
} from "react";



// Converts an API date into the YYYY-MM-DD value required by HTML date inputs.
function toDateInputValue(
    value
) {
    if (!value) {
        return "";
    }

    return String(
        value
    ).slice(
        0,
        10
    );
}


// Displays the create/edit form and submits normalized Academic Year data.
export default function AcademicYearForm({
    academicYear,
    submitting,
    onSubmit,
    onCancel,
}) {
    const isEditing =
        Boolean(
            academicYear
        );

    const [
        name,
        setName,
    ] = useState(
        academicYear?.name ??
        ""
    );

    const [
        startDate,
        setStartDate,
    ] = useState(
        toDateInputValue(
            academicYear
                ?.startDate
        )
    );

    const [
        endDate,
        setEndDate,
    ] = useState(
        toDateInputValue(
            academicYear
                ?.endDate
        )
    );

    const [
        isCurrent,
        setIsCurrent,
    ] = useState(false);

    const [
        validationError,
        setValidationError,
    ] = useState("");


    // Validates the Academic Year form and sends clean data to the parent page.
    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !name.trim() ||
            !startDate ||
            !endDate
        ) {
            setValidationError(
                "Complete all required fields."
            );

            return;
        }

        if (
            new Date(endDate) <=
            new Date(startDate)
        ) {
            setValidationError(
                "End date must be after the start date."
            );

            return;
        }

        setValidationError("");

        onSubmit({
            name:
                name.trim(),

            startDate,
            endDate,

            ...(
                !isEditing
                    ? {
                          isCurrent,
                      }
                    : {}
            ),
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
                    {isEditing
                        ? "Edit Academic Year"
                        : "Add Academic Year"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Define the school session and its official date range.
                </p>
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
                        htmlFor="academicYearName"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Session Name
                    </label>

                    <input
                        id="academicYearName"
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
                        placeholder="2026/2027"
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    />
                </div>

                <div>
                    <label
                        htmlFor="academicYearStartDate"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Start Date
                    </label>

                    <input
                        id="academicYearStartDate"
                        type="date"
                        value={
                            startDate
                        }
                        onChange={
                            (event) =>
                                setStartDate(
                                    event.target.value
                                )
                        }
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    />
                </div>

                <div>
                    <label
                        htmlFor="academicYearEndDate"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        End Date
                    </label>

                    <input
                        id="academicYearEndDate"
                        type="date"
                        value={
                            endDate
                        }
                        onChange={
                            (event) =>
                                setEndDate(
                                    event.target.value
                                )
                        }
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    />
                </div>
            </div>

            {!isEditing && (
                <label className="mt-4 flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                    <input
                        type="checkbox"
                        checked={
                            isCurrent
                        }
                        onChange={
                            (event) =>
                                setIsCurrent(
                                    event.target.checked
                                )
                        }
                    />

                    <span>
                        <strong className="block text-sm text-gray-900">
                            Make this the current academic year
                        </strong>

                        <span className="text-xs text-gray-500">
                            The previous current year will automatically be replaced.
                        </span>
                    </span>
                </label>
            )}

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
                        : isEditing
                        ? "Save Changes"
                        : "Create Academic Year"}
                </button>
            </div>
        </form>
    );
}
