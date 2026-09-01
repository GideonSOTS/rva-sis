/**
 * Term Form Component
 *
 * Used to create or edit First, Second and Third Term.
 *
 * The Academic Year is chosen by the parent Terms page.
 *
 * The component deliberately uses its props only as initial state.
 * The parent supplies a React key when changing the edited Term,
 * so no state-resetting useEffect is required.
 */

import {
    useState,
} from "react";

const TERM_NAMES = [
    "First Term",
    "Second Term",
    "Third Term",
];


// Converts an API date into the YYYY-MM-DD value required by a date input.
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


// Displays and validates the create/edit Term form.
export default function TermForm({
    academicYear,
    term,
    existingTerms,
    submitting,
    onSubmit,
    onCancel,
}) {
    const isEditing =
        Boolean(term);

    const [
        name,
        setName,
    ] = useState(
        term?.name ??
        ""
    );

    const [
        startDate,
        setStartDate,
    ] = useState(
        toDateInputValue(
            term?.startDate
        )
    );

    const [
        endDate,
        setEndDate,
    ] = useState(
        toDateInputValue(
            term?.endDate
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


    const unavailableNames =
        existingTerms
            .filter(
                (existingTerm) =>
                    existingTerm.id !==
                    term?.id
            )
            .map(
                (existingTerm) =>
                    existingTerm.name
            );


    // Validates Term form values before passing clean data to the parent page.
    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !name ||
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
            name,
            startDate,
            endDate,

            ...(
                !isEditing
                    ? {
                          academicYearId:
                              academicYear.id,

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
                        ? `Edit ${term.name}`
                        : "Add Term"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Academic Year:{" "}
                    <strong>
                        {
                            academicYear.name
                        }
                    </strong>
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
                        htmlFor="termName"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Term
                    </label>

                    <select
                        id="termName"
                        value={
                            name
                        }
                        onChange={
                            (event) =>
                                setName(
                                    event.target.value
                                )
                        }
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    >
                        <option value="">
                            Select Term
                        </option>

                        {TERM_NAMES.map(
                            (
                                termName
                            ) => (
                                <option
                                    key={
                                        termName
                                    }
                                    value={
                                        termName
                                    }
                                    disabled={
                                        unavailableNames.includes(
                                            termName
                                        )
                                    }
                                >
                                    {
                                        termName
                                    }
                                </option>
                            )
                        )}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="termStartDate"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Start Date
                    </label>

                    <input
                        id="termStartDate"
                        type="date"
                        min={
                            toDateInputValue(
                                academicYear.startDate
                            )
                        }
                        max={
                            toDateInputValue(
                                academicYear.endDate
                            )
                        }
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
                        htmlFor="termEndDate"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        End Date
                    </label>

                    <input
                        id="termEndDate"
                        type="date"
                        min={
                            toDateInputValue(
                                academicYear.startDate
                            )
                        }
                        max={
                            toDateInputValue(
                                academicYear.endDate
                            )
                        }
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

            {!isEditing &&
                academicYear.isCurrent && (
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
                            Make this the current Term
                        </strong>

                        <span className="text-xs text-gray-500">
                            Any previously current Term will automatically be cleared.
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
                        : "Create Term"}
                </button>
            </div>
        </form>
    );
}
