/**
 * Enrollment Form Component
 *
 * Enrolls one Student into the academic context already selected
 * on the Enrollment page.
 *
 * Academic Year, Term and Class are intentionally not repeated
 * as dropdowns inside this form.
 */

import {
    useMemo,
    useState,
} from "react";


// Displays the Student-selection form used to create an Enrollment.
export default function EnrollmentForm({
    students,
    existingEnrollments,
    context,
    submitting,
    onSubmit,
    onCancel,
}) {
    const [
        studentId,
        setStudentId,
    ] = useState("");

    const [
        search,
        setSearch,
    ] = useState("");

    const [
        validationError,
        setValidationError,
    ] = useState("");


    const enrolledStudentIds =
        useMemo(
            () =>
                new Set(
                    existingEnrollments.map(
                        (enrollment) =>
                            Number(
                                enrollment.studentId
                            )
                    )
                ),
            [
                existingEnrollments,
            ]
        );


    const availableStudents =
        useMemo(
            () => {
                const normalizedSearch =
                    search
                        .trim()
                        .toLowerCase();

                return students.filter(
                    (student) => {
                        if (
                            enrolledStudentIds.has(
                                Number(
                                    student.id
                                )
                            )
                        ) {
                            return false;
                        }

                        if (
                            !normalizedSearch
                        ) {
                            return true;
                        }

                        const fullName =
                            `${student.firstName ?? ""} ${student.middleName ?? ""} ${student.lastName ?? ""}`
                                .toLowerCase();

                        const admissionNo =
                            (
                                student.admissionNo ??
                                ""
                            ).toLowerCase();

                        return (
                            fullName.includes(
                                normalizedSearch
                            ) ||
                            admissionNo.includes(
                                normalizedSearch
                            )
                        );
                    }
                );
            },
            [
                students,
                enrolledStudentIds,
                search,
            ]
        );


    // Validates the selected Student and starts Enrollment creation.
    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !studentId
        ) {
            setValidationError(
                "Select a Student to enroll."
            );

            return;
        }

        setValidationError("");

        onSubmit(
            Number(
                studentId
            )
        );
    }


    return (
        <form
            onSubmit={
                handleSubmit
            }
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
            <div>
                <h3 className="text-lg font-semibold text-gray-900">
                    Enroll Student
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Add a Student to the selected Class and academic period.
                </p>
            </div>

            <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Enrollment Context
                </p>

                <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                        <p className="text-xs text-gray-500">
                            Academic Year
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                            {
                                context.academicYearName
                            }
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Term
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                            {
                                context.termName
                            }
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">
                            Class
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                            {
                                context.className
                            }
                        </p>
                    </div>
                </div>
            </div>

            {validationError && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {
                        validationError
                    }
                </div>
            )}

            <div className="mt-5">
                <label
                    htmlFor="studentSearch"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Find Student
                </label>

                <input
                    id="studentSearch"
                    type="search"
                    value={
                        search
                    }
                    onChange={
                        (event) =>
                            setSearch(
                                event.target.value
                            )
                    }
                    placeholder="Search name or admission number"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                />
            </div>

            <div className="mt-4">
                <label
                    htmlFor="enrollmentStudent"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Student
                </label>

                <select
                    id="enrollmentStudent"
                    value={
                        studentId
                    }
                    onChange={
                        (event) =>
                            setStudentId(
                                event.target.value
                            )
                    }
                    disabled={
                        submitting
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                >
                    <option value="">
                        {availableStudents.length ===
                        0
                            ? "No available Students"
                            : "Select Student"}
                    </option>

                    {availableStudents.map(
                        (student) => (
                            <option
                                key={
                                    student.id
                                }
                                value={
                                    student.id
                                }
                            >
                                {
                                    student.admissionNo
                                }
                                {" — "}
                                {
                                    student.firstName
                                }
                                {" "}
                                {
                                    student.middleName ??
                                    ""
                                }
                                {" "}
                                {
                                    student.lastName
                                }
                            </option>
                        )
                    )}
                </select>
            </div>

            <p className="mt-2 text-xs text-gray-500">
                Students already enrolled for this Academic Year and Term are automatically excluded.
            </p>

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
                        submitting ||
                        availableStudents.length ===
                            0
                    }
                    className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white disabled:opacity-40"
                >
                    {submitting
                        ? "Enrolling..."
                        : "Enroll Student"}
                </button>
            </div>
        </form>
    );
}
