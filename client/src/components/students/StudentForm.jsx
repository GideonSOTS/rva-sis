/**
 * Student Form Component
 *
 * Creates and edits the permanent personal record of a Student.
 *
 * Class, Academic Year and Term are intentionally not included here.
 * Those belong to Enrollment rather than the Student profile.
 */

import {
    useState,
} from "react";


// Converts an API date value into the YYYY-MM-DD format expected by date inputs.
function formatDateForInput(
    value
) {
    if (
        !value
    ) {
        return "";
    }

    return new Date(
        value
    )
        .toISOString()
        .slice(
            0,
            10
        );
}


// Displays and validates the Student create/edit form.
export default function StudentForm({
    student,
    submitting,
    onSubmit,
    onCancel,
}) {
    const editing =
        Boolean(
            student
        );

    const [
        admissionNo,
        setAdmissionNo,
    ] = useState(
        student?.admissionNo ??
        ""
    );

    const [
        firstName,
        setFirstName,
    ] = useState(
        student?.firstName ??
        ""
    );

    const [
        middleName,
        setMiddleName,
    ] = useState(
        student?.middleName ??
        ""
    );

    const [
        lastName,
        setLastName,
    ] = useState(
        student?.lastName ??
        ""
    );

    const [
        dateOfBirth,
        setDateOfBirth,
    ] = useState(
        formatDateForInput(
            student?.dateOfBirth
        )
    );

    const [
        gender,
        setGender,
    ] = useState(
        student?.gender ??
        ""
    );

    const [
        address,
        setAddress,
    ] = useState(
        student?.address ??
        ""
    );

    const [
        validationError,
        setValidationError,
    ] = useState("");


    // Validates Student information and sends it to the parent page.
    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !admissionNo.trim() ||
            !firstName.trim() ||
            !lastName.trim() ||
            !gender
        ) {
            setValidationError(
                "Admission number, first name, last name and gender are required."
            );

            return;
        }

        if (
            firstName.trim().length <
            2
        ) {
            setValidationError(
                "First name must contain at least 2 characters."
            );

            return;
        }

        if (
            lastName.trim().length <
            2
        ) {
            setValidationError(
                "Last name must contain at least 2 characters."
            );

            return;
        }

        setValidationError("");

        onSubmit({
            admissionNo:
                admissionNo.trim(),

            firstName:
                firstName.trim(),

            middleName:
                middleName.trim(),

            lastName:
                lastName.trim(),

            dateOfBirth:
                dateOfBirth ||
                undefined,

            gender,

            address:
                address.trim(),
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
                        ? "Edit Student"
                        : "Add Student"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Manage the Student's permanent personal information.
                </p>
            </div>

            {validationError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {
                        validationError
                    }
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <div>
                    <label
                        htmlFor="admissionNo"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Admission Number
                    </label>

                    <input
                        id="admissionNo"
                        type="text"
                        value={
                            admissionNo
                        }
                        onChange={
                            (event) =>
                                setAdmissionNo(
                                    event.target.value
                                )
                        }
                        disabled={
                            submitting
                        }
                        placeholder="RVA/2026/001"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    />
                </div>

                <div>
                    <label
                        htmlFor="firstName"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        First Name
                    </label>

                    <input
                        id="firstName"
                        type="text"
                        value={
                            firstName
                        }
                        onChange={
                            (event) =>
                                setFirstName(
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
                        htmlFor="middleName"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Middle Name
                    </label>

                    <input
                        id="middleName"
                        type="text"
                        value={
                            middleName
                        }
                        onChange={
                            (event) =>
                                setMiddleName(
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
                        htmlFor="lastName"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Last Name
                    </label>

                    <input
                        id="lastName"
                        type="text"
                        value={
                            lastName
                        }
                        onChange={
                            (event) =>
                                setLastName(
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
                        htmlFor="dateOfBirth"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Date of Birth
                    </label>

                    <input
                        id="dateOfBirth"
                        type="date"
                        value={
                            dateOfBirth
                        }
                        onChange={
                            (event) =>
                                setDateOfBirth(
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
                        htmlFor="gender"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Gender
                    </label>

                    <select
                        id="gender"
                        value={
                            gender
                        }
                        onChange={
                            (event) =>
                                setGender(
                                    event.target.value
                                )
                        }
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                    >
                        <option value="">
                            Select Gender
                        </option>

                        <option value="MALE">
                            Male
                        </option>

                        <option value="FEMALE">
                            Female
                        </option>
                    </select>
                </div>

                <div className="md:col-span-2 xl:col-span-3">
                    <label
                        htmlFor="address"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Address
                    </label>

                    <textarea
                        id="address"
                        value={
                            address
                        }
                        onChange={
                            (event) =>
                                setAddress(
                                    event.target.value
                                )
                        }
                        disabled={
                            submitting
                        }
                        rows="3"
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
                        : "Create Student"}
                </button>
            </div>
        </form>
    );
}
