/**
 * Enrollments Management Page
 *
 * Manages Student placement and Enrollment viewing inside an academic period.
 *
 * Admins can choose Academic Year, Term and Class and can manage Enrollment
 * records. Teachers do not see Academic Year or Term; the page keeps the
 * current period internally and only exposes their assigned Class context.
 *
 * The Enrollment form remains Admin-only and only asks for the Student
 * because the page already owns the full academic context.
 */

import {
    useEffect,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import EnrollmentForm from
    "../../components/enrollments/EnrollmentForm.jsx";

import EnrollmentSummary from
    "../../components/enrollments/EnrollmentSummary.jsx";

import EnrollmentTable from
    "../../components/enrollments/EnrollmentTable.jsx";

import {
    getAcademicYears,
} from "../../api/academicYears.api.js";

import {
    getTerms,
} from "../../api/terms.api.js";

import {
    getClasses,
} from "../../api/classes.api.js";

import {
    getStudents,
} from "../../api/students.api.js";

import {
    createEnrollment,
    getEnrollments,
    updateEnrollmentStatus,
} from "../../api/enrollments.api.js";

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Coordinates Enrollment context, Student selection and status operations.
export default function Enrollments() {
    const {
        user,
    } = useAuth();

    const canManage =
        user?.role ===
        "ADMIN";

    const [
        academicYears,
        setAcademicYears,
    ] = useState([]);

    const [
        terms,
        setTerms,
    ] = useState([]);

    const [
        classes,
        setClasses,
    ] = useState([]);

    const [
        students,
        setStudents,
    ] = useState([]);

    const [
        enrollments,
        setEnrollments,
    ] = useState([]);

    const [
        academicYearId,
        setAcademicYearId,
    ] = useState("");

    const [
        termId,
        setTermId,
    ] = useState("");

    const [
        classId,
        setClassId,
    ] = useState("");

    const [
        showForm,
        setShowForm,
    ] = useState(false);

    const [
        submitting,
        setSubmitting,
    ] = useState(false);

    const [
        busyId,
        setBusyId,
    ] = useState(null);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState("");

    const [
        success,
        setSuccess,
    ] = useState("");


    const selectedAcademicYear =
        academicYears.find(
            (item) =>
                Number(item.id) ===
                Number(
                    academicYearId
                )
        );

    const selectedTerm =
        terms.find(
            (item) =>
                Number(item.id) ===
                Number(
                    termId
                )
        );

    const selectedClass =
        classes.find(
            (item) =>
                Number(item.id) ===
                Number(
                    classId
                )
        );


    const contextComplete =
        Boolean(
            academicYearId &&
            termId &&
            classId
        );


    const enrollmentContext = {
        academicYearName:
            selectedAcademicYear?.name ??
            "—",

        termName:
            selectedTerm?.name ??
            "—",

        className:
            selectedClass?.name ??
            "—",
    };


    useEffect(() => {
        let cancelled =
            false;

        // Loads Academic Years, Classes and Students required by Enrollment.
        async function loadInitialData() {
            try {
                const [
                    yearResponse,
                    classResponse,
                    studentResponse,
                ] =
                    await Promise.all([
                        getAcademicYears(),

                        getClasses({
                            status:
                                "ACTIVE",
                        }),

                        getStudents({
                            page: 1,
                            limit: 100,
                            status:
                                "ACTIVE",
                        }),
                    ]);

                if (
                    cancelled
                ) {
                    return;
                }

                const years =
                    yearResponse
                        .academicYears ??
                    [];

                setAcademicYears(
                    years
                );

                setClasses(
                    classResponse
                        .classes ??
                    []
                );

                setStudents(
                    studentResponse
                        .students ??
                    []
                );

                const currentYear =
                    years.find(
                        (year) =>
                            year.isCurrent
                    );

                if (
                    currentYear
                ) {
                    setAcademicYearId(
                        String(
                            currentYear.id
                        )
                    );
                }
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load Enrollment data."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoading(
                        false
                    );
                }
            }
        }

        loadInitialData();

        return () => {
            cancelled = true;
        };
    }, []);


    useEffect(() => {
        if (
            !academicYearId
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads Terms belonging to the selected Academic Year.
        async function loadTerms() {
            try {
                const response =
                    await getTerms({
                        academicYearId,
                    });

                if (
                    cancelled
                ) {
                    return;
                }

                const loadedTerms =
                    response.terms ??
                    [];

                setTerms(
                    loadedTerms
                );

                const currentTerm =
                    loadedTerms.find(
                        (term) =>
                            term.isCurrent
                    );

                if (
                    currentTerm
                ) {
                    setTermId(
                        String(
                            currentTerm.id
                        )
                    );
                }
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load Terms."
                    );
                }
            }
        }

        loadTerms();

        return () => {
            cancelled = true;
        };
    }, [
        academicYearId,
    ]);


    useEffect(() => {
        if (
            !contextComplete
        ) {
            return undefined;
        }

        let cancelled =
            false;

        // Loads Enrollment records for the selected Academic Year, Term and Class.
        async function loadEnrollments() {
            try {
                const response =
                    await getEnrollments({
                        academicYearId,
                        termId,
                        classId,
                    });

                if (
                    !cancelled
                ) {
                    setEnrollments(
                        response.enrollments ??
                        []
                    );
                }
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setEnrollments([]);

                    setError(
                        loadError.message ||
                        "Unable to load Enrollments."
                    );
                }
            }
        }

        loadEnrollments();

        return () => {
            cancelled = true;
        };
    }, [
        academicYearId,
        termId,
        classId,
        contextComplete,
    ]);


    // Reloads Enrollment records after a successful mutation.
    async function reloadEnrollments() {
        const response =
            await getEnrollments({
                academicYearId,
                termId,
                classId,
            });

        setEnrollments(
            response.enrollments ??
            []
        );
    }


    // Changes Academic Year and clears dependent Enrollment context.
    function handleAcademicYearChange(
        event
    ) {
        setAcademicYearId(
            event.target.value
        );

        setTerms([]);
        setTermId("");
        setClassId("");
        setEnrollments([]);
        setShowForm(false);

        setError("");
        setSuccess("");
    }


    // Changes Term and clears the selected Class.
    function handleTermChange(
        event
    ) {
        setTermId(
            event.target.value
        );

        setClassId("");
        setEnrollments([]);
        setShowForm(false);

        setError("");
        setSuccess("");
    }


    // Changes Class and closes any stale Enrollment form.
    function handleClassChange(
        event
    ) {
        setClassId(
            event.target.value
        );

        setEnrollments([]);
        setShowForm(false);

        setError("");
        setSuccess("");
    }


    // Opens the Student Enrollment form when academic context is complete.
    function handleAdd() {
        if (
            !contextComplete
        ) {
            setError(
                canManage
                    ? "Select Academic Year, Term and Class first."
                    : "Select Class first."
            );

            return;
        }

        setShowForm(
            true
        );

        setError("");
        setSuccess("");
    }


    // Creates one Enrollment using the selected page context.
    async function handleCreateEnrollment(
        studentId
    ) {
        try {
            setSubmitting(
                true
            );

            setError("");
            setSuccess("");

            const response =
                await createEnrollment({
                    studentId,

                    classId:
                        Number(
                            classId
                        ),

                    academicYearId:
                        Number(
                            academicYearId
                        ),

                    termId:
                        Number(
                            termId
                        ),
                });

            setSuccess(
                response.message ||
                "Student enrolled successfully."
            );

            setShowForm(
                false
            );

            await reloadEnrollments();
        } catch (
            saveError
        ) {
            setError(
                saveError.message ||
                "Unable to enroll Student."
            );
        } finally {
            setSubmitting(
                false
            );
        }
    }


    // Changes an ACTIVE Enrollment to COMPLETED or WITHDRAWN.
    async function handleStatusChange(
        enrollment,
        status
    ) {
        const action =
            status ===
            "COMPLETED"
                ? "complete"
                : "withdraw";

        const confirmed =
            window.confirm(
                `Are you sure you want to ${action} the enrollment for ${enrollment.student?.firstName ?? "this student"}?`
            );

        if (
            !confirmed
        ) {
            return;
        }

        try {
            setBusyId(
                enrollment.id
            );

            setError("");
            setSuccess("");

            const response =
                await updateEnrollmentStatus(
                    enrollment.id,
                    status
                );

            setSuccess(
                response.message ||
                "Enrollment status updated successfully."
            );

            await reloadEnrollments();
        } catch (
            updateError
        ) {
            setError(
                updateError.message ||
                "Unable to update Enrollment status."
            );
        } finally {
            setBusyId(
                null
            );
        }
    }


    if (
        loading
    ) {
        return (
            <AppLayout>
                <div className="p-6 text-gray-500">
                    Loading Enrollments...
                </div>
            </AppLayout>
        );
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Enrollments
                            </h1>

                            <p className="mt-1 text-sm text-gray-600">
                                {canManage
                                    ? "Place Students into Classes for each Academic Year and Term."
                                    : "View Students in your assigned Class."}
                            </p>
                        </div>

                        {canManage && (
                            <button
                                type="button"
                                onClick={
                                    handleAdd
                                }
                                disabled={
                                    !contextComplete ||
                                    showForm
                                }
                                className="rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                + Enroll Student
                            </button>
                        )}
                    </header>

                    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div
                            className={
                                canManage
                                    ? "grid gap-4 md:grid-cols-3"
                                    : "grid gap-4"
                            }
                        >
                            {canManage && (
                                <>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Academic Year
                                        </label>

                                        <select
                                            value={
                                                academicYearId
                                            }
                                            onChange={
                                                handleAcademicYearChange
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                                        >
                                            <option value="">
                                                Select Academic Year
                                            </option>

                                            {academicYears.map(
                                                (year) => (
                                                    <option
                                                        key={
                                                            year.id
                                                        }
                                                        value={
                                                            year.id
                                                        }
                                                    >
                                                        {
                                                            year.name
                                                        }

                                                        {year.isCurrent
                                                            ? " • Current"
                                                            : ""}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Term
                                        </label>

                                        <select
                                            value={
                                                termId
                                            }
                                            onChange={
                                                handleTermChange
                                            }
                                            disabled={
                                                !academicYearId
                                            }
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 disabled:bg-gray-100"
                                        >
                                            <option value="">
                                                Select Term
                                            </option>

                                            {terms.map(
                                                (term) => (
                                                    <option
                                                        key={
                                                            term.id
                                                        }
                                                        value={
                                                            term.id
                                                        }
                                                    >
                                                        {
                                                            term.name
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Class
                                </label>

                                <select
                                    value={
                                        classId
                                    }
                                    onChange={
                                        handleClassChange
                                    }
                                    disabled={
                                        !termId
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 disabled:bg-gray-100"
                                >
                                    <option value="">
                                        Select Class
                                    </option>

                                    {classes.map(
                                        (
                                            classItem
                                        ) => (
                                            <option
                                                key={
                                                    classItem.id
                                                }
                                                value={
                                                    classItem.id
                                                }
                                            >
                                                {
                                                    classItem.name
                                                }
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>
                        </div>

                        {contextComplete && (
                            <div className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                                Enrollment context ready:{" "}

                                {canManage && (
                                    <>
                                        <strong>
                                            {
                                                selectedAcademicYear?.name
                                            }
                                        </strong>

                                        {" • "}

                                        <strong>
                                            {
                                                selectedTerm?.name
                                            }
                                        </strong>

                                        {" • "}
                                    </>
                                )}

                                <strong>
                                    {
                                        selectedClass?.name
                                    }
                                </strong>
                            </div>
                        )}
                    </section>

                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {
                                error
                            }
                        </div>
                    )}

                    {success && (
                        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                            {
                                success
                            }
                        </div>
                    )}

                    {contextComplete && (
                        <EnrollmentSummary
                            enrollments={
                                enrollments
                            }
                        />
                    )}

                    {showForm &&
                        canManage &&
                        contextComplete && (
                            <EnrollmentForm
                                key={`${academicYearId}-${termId}-${classId}`}
                                students={
                                    students
                                }
                                existingEnrollments={
                                    enrollments
                                }
                                context={
                                    enrollmentContext
                                }
                                submitting={
                                    submitting
                                }
                                onSubmit={
                                    handleCreateEnrollment
                                }
                                onCancel={() =>
                                    setShowForm(
                                        false
                                    )
                                }
                            />
                        )}

                    {contextComplete ? (
                        <EnrollmentTable
                            enrollments={
                                enrollments
                            }
                            canManage={
                                canManage
                            }
                            busyId={
                                busyId
                            }
                            onStatusChange={
                                handleStatusChange
                            }
                        />
                    ) : (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                            <h3 className="font-semibold text-gray-800">
                                Select Enrollment Context
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {canManage
                                    ? "Choose Academic Year, Term and Class to view or enroll Students."
                                    : "Choose your assigned Class to view Students."}
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
