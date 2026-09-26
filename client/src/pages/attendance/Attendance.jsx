/**
 * Attendance Page
 *
 * Provides daily Attendance recording for Administrators and Teachers.
 *
 * ADMIN:
 * - sees all current Students
 * - records Arrived
 * - records Left
 *
 * TEACHER:
 * - sees only Students in assigned Classes
 * - records In Class
 *
 * School Calendar rules are respected before Attendance is displayed
 * or recorded.
 */

import {
    useEffect,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import {
    useAuth,
} from "../../hooks/useAuth.js";

import {
    getTodayAttendance,
    markStudentArrived,
    markStudentInClass,
    markStudentLeft,
} from "../../api/attendance.api.js";


// Builds the Student's complete display name.
function getStudentName(
    student
) {
    return [
        student?.firstName,
        student?.middleName,
        student?.lastName,
    ]
        .filter(Boolean)
        .join(" ");
}


// Formats an Attendance timestamp.
function formatAttendanceTime(
    value
) {
    if (
        !value
    ) {
        return "";
    }

    return new Date(
        value
    ).toLocaleTimeString(
        [],
        {
            hour:
                "numeric",

            minute:
                "2-digit",
        }
    );
}


// Formats today's date for display.
function formatToday() {
    return new Date().toLocaleDateString(
        [],
        {
            weekday:
                "long",

            day:
                "numeric",

            month:
                "long",

            year:
                "numeric",
        }
    );
}


// Returns readable Attendance status text.
function getStatusText(
    record
) {
    const status =
        record.currentStatus;

    if (
        status?.code ===
        "LEFT"
    ) {
        return `Left • ${formatAttendanceTime(
            status.timestamp
        )}`;
    }

    if (
        status?.code ===
        "IN_CLASS"
    ) {
        return "In class";
    }

    if (
        status?.code ===
        "ARRIVED"
    ) {
        return `Arrived • ${formatAttendanceTime(
            status.timestamp
        )}`;
    }

    return "Not yet recorded";
}


// Returns visual styling for an Attendance state.
function getStatusClass(
    code
) {
    if (
        code ===
        "LEFT"
    ) {
        return "bg-slate-100 text-slate-700";
    }

    if (
        code ===
        "IN_CLASS"
    ) {
        return "bg-emerald-100 text-emerald-700";
    }

    if (
        code ===
        "ARRIVED"
    ) {
        return "bg-blue-100 text-blue-700";
    }

    return "bg-amber-50 text-amber-700";
}


// Displays today's Attendance workflow.
export default function Attendance() {
    const {
        user,
    } = useAuth();

    const isAdmin =
        user?.role ===
        "ADMIN";

    const isTeacher =
        user?.role ===
        "TEACHER";

    const [
        records,
        setRecords,
    ] = useState([]);

    const [
        classes,
        setClasses,
    ] = useState([]);

    const [
        schoolDay,
        setSchoolDay,
    ] = useState(null);

    const [
        selectedClassId,
        setSelectedClassId,
    ] = useState("");

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        busyEnrollmentId,
        setBusyEnrollmentId,
    ] = useState(null);

    const [
        error,
        setError,
    ] = useState("");

    const [
        success,
        setSuccess,
    ] = useState("");


    // Loads today's Attendance roster and School Calendar state.
    async function loadAttendance(
        classId =
            selectedClassId
    ) {
        const response =
            await getTodayAttendance({
                classId:
                    classId ||
                    undefined,
            });

        setSchoolDay(
            response.schoolDay ??
            null
        );

        setRecords(
            response.records ??
            []
        );

        setClasses(
            response.classes ??
            []
        );
    }


    useEffect(() => {
        let cancelled =
            false;

        // Loads Attendance when the page first opens.
        async function loadInitialAttendance() {
            try {
                const response =
                    await getTodayAttendance();

                if (
                    cancelled
                ) {
                    return;
                }

                setSchoolDay(
                    response.schoolDay ??
                    null
                );

                setRecords(
                    response.records ??
                    []
                );

                setClasses(
                    response.classes ??
                    []
                );
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load today's Attendance."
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

        loadInitialAttendance();

        return () => {
            cancelled =
                true;
        };
    }, []);


    // Changes the visible Class roster.
    async function handleClassChange(
        event
    ) {
        const value =
            event.target.value;

        setSelectedClassId(
            value
        );

        setError("");
        setSuccess("");

        try {
            setLoading(
                true
            );

            await loadAttendance(
                value
            );
        } catch (
            loadError
        ) {
            setError(
                loadError.message ||
                "Unable to load this Class."
            );
        } finally {
            setLoading(
                false
            );
        }
    }


    // Records school arrival for an Administrator.
    async function handleArrive(
        enrollmentId
    ) {
        try {
            setBusyEnrollmentId(
                enrollmentId
            );

            setError("");
            setSuccess("");

            const response =
                await markStudentArrived(
                    enrollmentId
                );

            setSuccess(
                response.message ||
                "Arrival recorded successfully."
            );

            await loadAttendance();
        } catch (
            actionError
        ) {
            setError(
                actionError.message ||
                "Unable to record arrival."
            );
        } finally {
            setBusyEnrollmentId(
                null
            );
        }
    }


    // Records classroom presence for an assigned Teacher.
    async function handleInClass(
        enrollmentId
    ) {
        try {
            setBusyEnrollmentId(
                enrollmentId
            );

            setError("");
            setSuccess("");

            const response =
                await markStudentInClass(
                    enrollmentId
                );

            setSuccess(
                response.message ||
                "Student marked In Class."
            );

            await loadAttendance();
        } catch (
            actionError
        ) {
            setError(
                actionError.message ||
                "Unable to record classroom Attendance."
            );
        } finally {
            setBusyEnrollmentId(
                null
            );
        }
    }


    // Records school departure for an Administrator.
    async function handleLeave(
        enrollmentId
    ) {
        try {
            setBusyEnrollmentId(
                enrollmentId
            );

            setError("");
            setSuccess("");

            const response =
                await markStudentLeft(
                    enrollmentId
                );

            setSuccess(
                response.message ||
                "Departure recorded successfully."
            );

            await loadAttendance();
        } catch (
            actionError
        ) {
            setError(
                actionError.message ||
                "Unable to record departure."
            );
        } finally {
            setBusyEnrollmentId(
                null
            );
        }
    }


    return (
        <AppLayout>
            <section className="min-h-screen bg-slate-100/80 p-4 sm:p-6">

                <div className="mx-auto max-w-7xl space-y-6">

                    <header>
                        <p className="text-sm font-medium text-slate-500">
                            Daily Work
                        </p>

                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                            Attendance
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            {isAdmin
                                ? "Record Student arrival and departure."
                                : "Confirm classroom Attendance for your assigned Students."}
                        </p>
                    </header>


                    {error && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        >
                            {error}
                        </div>
                    )}


                    {success && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                            {success}
                        </div>
                    )}


                    {loading &&
                    !schoolDay ? (
                        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500 shadow-sm">
                            Loading Attendance...
                        </div>
                    ) : schoolDay &&
                    !schoolDay.isSchoolDay ? (
                        <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                                📅
                            </div>

                            <h2 className="mt-5 text-xl font-semibold text-slate-900">
                                School Closed Today
                            </h2>

                            <p className="mt-2 text-base font-medium text-slate-700">
                                {schoolDay.title ||
                                    "School Closed"}
                            </p>

                            {schoolDay.notes && (
                                <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
                                    {schoolDay.notes}
                                </p>
                            )}

                            <p className="mt-4 text-sm text-slate-400">
                                {formatToday()}
                            </p>

                            <div className="mx-auto mt-6 max-w-lg rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                                Attendance recording is disabled for this date.
                            </div>

                        </section>
                    ) : (
                        <>
                            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                                    <div className="w-full sm:max-w-sm">

                                        <label
                                            htmlFor="attendance-class"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Class
                                        </label>

                                        <select
                                            id="attendance-class"
                                            value={
                                                selectedClassId
                                            }
                                            onChange={
                                                handleClassChange
                                            }
                                            disabled={
                                                loading
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                                        >
                                            <option value="">
                                                {isTeacher
                                                    ? "All Assigned Classes"
                                                    : "All Classes"}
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
                                                        {classItem.name}
                                                    </option>
                                                )
                                            )}

                                        </select>

                                    </div>


                                    <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                                        Today • {formatToday()}
                                    </div>

                                </div>

                            </section>


                            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                                <div className="border-b border-slate-100 px-5 py-4">

                                    <div className="flex items-center justify-between">

                                        <div>
                                            <h2 className="font-semibold text-slate-900">
                                                Student Attendance
                                            </h2>

                                            <p className="mt-1 text-sm text-slate-500">
                                                {records.length} student
                                                {records.length ===
                                                1
                                                    ? ""
                                                    : "s"}
                                            </p>
                                        </div>

                                        {loading && (
                                            <span className="text-xs text-slate-400">
                                                Refreshing...
                                            </span>
                                        )}

                                    </div>

                                </div>


                                {records.length ===
                                0 ? (
                                    <div className="p-10 text-center">

                                        <h3 className="text-sm font-semibold text-slate-800">
                                            No Students Found
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-500">
                                            {isTeacher
                                                ? "No active Students are available in your assigned Classes."
                                                : "No active Students are enrolled for the current Term."}
                                        </p>

                                    </div>
                                ) : (
                                    <div className="overflow-x-auto">

                                        <table className="min-w-full divide-y divide-slate-200">

                                            <thead className="bg-slate-50">
                                                <tr>
                                                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                        Admission No.
                                                    </th>

                                                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                        Student
                                                    </th>

                                                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                        Class
                                                    </th>

                                                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                        Status
                                                    </th>

                                                    <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                        Action
                                                    </th>
                                                </tr>
                                            </thead>


                                            <tbody className="divide-y divide-slate-100">

                                                {records.map(
                                                    (
                                                        record
                                                    ) => {
                                                        const code =
                                                            record.currentStatus
                                                                ?.code ??
                                                            "NOT_RECORDED";

                                                        const busy =
                                                            busyEnrollmentId ===
                                                            record.enrollmentId;

                                                        return (
                                                            <tr
                                                                key={
                                                                    record.enrollmentId
                                                                }
                                                            >

                                                                <td className="px-5 py-4 text-sm font-medium text-slate-700">
                                                                    {record.student
                                                                        ?.admissionNo ||
                                                                        "—"}
                                                                </td>


                                                                <td className="px-5 py-4 text-sm font-medium text-slate-900">
                                                                    {getStudentName(
                                                                        record.student
                                                                    )}
                                                                </td>


                                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                                    {record.class
                                                                        ?.name ||
                                                                        "—"}
                                                                </td>


                                                                <td className="px-5 py-4">

                                                                    <span
                                                                        className={[
                                                                            "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
                                                                            getStatusClass(
                                                                                code
                                                                            ),
                                                                        ].join(
                                                                            " "
                                                                        )}
                                                                    >
                                                                        {getStatusText(
                                                                            record
                                                                        )}
                                                                    </span>

                                                                </td>


                                                                <td className="px-5 py-4 text-right">

                                                                    {isAdmin &&
                                                                    code ===
                                                                        "NOT_RECORDED" && (
                                                                        <button
                                                                            type="button"
                                                                            disabled={
                                                                                busy
                                                                            }
                                                                            onClick={() =>
                                                                                handleArrive(
                                                                                    record.enrollmentId
                                                                                )
                                                                            }
                                                                            className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                                                                        >
                                                                            {busy
                                                                                ? "Recording..."
                                                                                : "Mark Arrived"}
                                                                        </button>
                                                                    )}


                                                                    {isAdmin &&
                                                                    (
                                                                        code ===
                                                                            "ARRIVED" ||
                                                                        code ===
                                                                            "IN_CLASS"
                                                                    ) && (
                                                                        <button
                                                                            type="button"
                                                                            disabled={
                                                                                busy
                                                                            }
                                                                            onClick={() =>
                                                                                handleLeave(
                                                                                    record.enrollmentId
                                                                                )
                                                                            }
                                                                            className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                                                                        >
                                                                            {busy
                                                                                ? "Recording..."
                                                                                : "Mark Left"}
                                                                        </button>
                                                                    )}


                                                                    {isAdmin &&
                                                                    code ===
                                                                        "LEFT" && (
                                                                        <span className="text-xs font-medium text-slate-400">
                                                                            Completed
                                                                        </span>
                                                                    )}


                                                                    {isTeacher &&
                                                                    code !==
                                                                        "IN_CLASS" &&
                                                                    code !==
                                                                        "LEFT" && (
                                                                        <button
                                                                            type="button"
                                                                            disabled={
                                                                                busy
                                                                            }
                                                                            onClick={() =>
                                                                                handleInClass(
                                                                                    record.enrollmentId
                                                                                )
                                                                            }
                                                                            className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                                                                        >
                                                                            {busy
                                                                                ? "Recording..."
                                                                                : "Mark In Class"}
                                                                        </button>
                                                                    )}


                                                                    {isTeacher &&
                                                                    code ===
                                                                        "IN_CLASS" && (
                                                                        <span className="text-xs font-medium text-emerald-600">
                                                                            Recorded
                                                                        </span>
                                                                    )}


                                                                    {isTeacher &&
                                                                    code ===
                                                                        "LEFT" && (
                                                                        <span className="text-xs font-medium text-slate-400">
                                                                            Left school
                                                                        </span>
                                                                    )}

                                                                </td>

                                                            </tr>
                                                        );
                                                    }
                                                )}

                                            </tbody>

                                        </table>

                                    </div>
                                )}

                            </section>
                        </>
                    )}

                </div>

            </section>
        </AppLayout>
    );
}
