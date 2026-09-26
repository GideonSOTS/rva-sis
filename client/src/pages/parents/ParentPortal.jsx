/**
 * Parent Portal
 *
 * Displays the authenticated Parent's profile, linked children
 * and today's Attendance information.
 *
 * Parent users only access their own linked Students.
 * School Calendar closures are displayed globally so a closed day
 * is never confused with a Student absence.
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
    getMyParentProfile,
    getMyStudents,
} from "../../api/parents.api.js";

import {
    getMyChildrenAttendanceToday,
} from "../../api/attendance.api.js";


// Builds the Student's full display name.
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


// Converts a value such as MALE into Male.
function formatText(
    value
) {
    if (
        !value
    ) {
        return "—";
    }

    const text =
        String(
            value
        ).toLowerCase();

    return (
        text.charAt(
            0
        ).toUpperCase() +
        text.slice(
            1
        )
    );
}


// Formats an Attendance checkpoint time.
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


// Builds readable Parent-facing Attendance text.
function getAttendanceText(
    attendanceItem
) {
    const status =
        attendanceItem
            ?.currentStatus;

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


// Returns Parent-facing Attendance badge styling.
function getAttendanceClass(
    attendanceItem
) {
    const code =
        attendanceItem
            ?.currentStatus
            ?.code;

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


// Displays the authenticated Parent's portal.
export default function ParentPortal() {
    const {
        user,
    } = useAuth();

    const [
        profile,
        setProfile,
    ] = useState(null);

    const [
        students,
        setStudents,
    ] = useState([]);

    const [
        attendance,
        setAttendance,
    ] = useState([]);

    const [
        schoolDay,
        setSchoolDay,
    ] = useState(null);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState("");


    useEffect(() => {
        let cancelled =
            false;

        // Loads Parent profile, linked Students and today's Attendance.
        async function loadPortal() {
            const [
                profileResult,
                studentsResult,
                attendanceResult,
            ] =
                await Promise.allSettled([
                    getMyParentProfile(),
                    getMyStudents(),
                    getMyChildrenAttendanceToday(),
                ]);

            if (
                cancelled
            ) {
                return;
            }


            if (
                profileResult.status ===
                "fulfilled"
            ) {
                setProfile(
                    profileResult
                        .value
                        ?.profile ??
                    null
                );
            }


            if (
                studentsResult.status ===
                "fulfilled"
            ) {
                setStudents(
                    studentsResult
                        .value
                        ?.students ??
                    []
                );
            } else {
                setError(
                    studentsResult
                        .reason
                        ?.message ||
                    "Unable to load your children."
                );
            }


            if (
                attendanceResult.status ===
                "fulfilled"
            ) {
                setAttendance(
                    attendanceResult
                        .value
                        ?.attendance ??
                    []
                );

                setSchoolDay(
                    attendanceResult
                        .value
                        ?.schoolDay ??
                    null
                );
            }


            setLoading(
                false
            );
        }


        loadPortal();


        return () => {
            cancelled =
                true;
        };
    }, []);


    // Finds today's Attendance record for one Student.
    function findStudentAttendance(
        studentId
    ) {
        return attendance.find(
            (
                item
            ) =>
                item.studentId ===
                studentId
        );
    }


    return (
        <AppLayout>
            <section className="min-h-screen bg-slate-100/80 p-4 sm:p-6">

                <div className="mx-auto max-w-6xl space-y-6">

                    <header>
                        <p className="text-sm font-medium text-slate-500">
                            Parent Portal
                        </p>

                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                            Welcome
                            {user?.name
                                ? `, ${user.name}`
                                : ""}
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            View your profile, linked children and today's Attendance.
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


                    {schoolDay &&
                    !schoolDay.isSchoolDay && (
                        <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5">

                            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                                Today's Attendance
                            </p>

                            <h2 className="mt-2 text-lg font-semibold text-blue-950">
                                School Closed Today
                            </h2>

                            <p className="mt-1 text-sm font-medium text-blue-800">
                                {schoolDay.title ||
                                    "School Closed"}
                            </p>

                            {schoolDay.notes && (
                                <p className="mt-2 text-sm leading-6 text-blue-700">
                                    {schoolDay.notes}
                                </p>
                            )}

                        </section>
                    )}


                    {loading ? (
                        <div className="space-y-4">

                            <div className="h-40 animate-pulse rounded-2xl bg-white" />

                            <div className="grid gap-4 md:grid-cols-2">

                                <div className="h-48 animate-pulse rounded-2xl bg-white" />

                                <div className="h-48 animate-pulse rounded-2xl bg-white" />

                            </div>

                        </div>
                    ) : (
                        <>
                            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

                                <div className="flex items-start justify-between gap-4">

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            My Profile
                                        </p>

                                        <h2 className="mt-2 text-lg font-semibold text-slate-900">
                                            {user?.name ||
                                                "Parent"}
                                        </h2>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Parent Account
                                        </p>
                                    </div>


                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                        PARENT
                                    </span>

                                </div>


                                <dl className="mt-6 grid gap-5 sm:grid-cols-2">

                                    <div>
                                        <dt className="text-xs font-medium text-slate-400">
                                            Email
                                        </dt>

                                        <dd className="mt-1 text-sm font-medium text-slate-800">
                                            {user?.email ||
                                                "—"}
                                        </dd>
                                    </div>


                                    <div>
                                        <dt className="text-xs font-medium text-slate-400">
                                            Phone Number
                                        </dt>

                                        <dd className="mt-1 text-sm font-medium text-slate-800">
                                            {profile?.phone ||
                                                "Not provided"}
                                        </dd>
                                    </div>


                                    <div className="sm:col-span-2">
                                        <dt className="text-xs font-medium text-slate-400">
                                            Residential Address
                                        </dt>

                                        <dd className="mt-1 text-sm leading-6 text-slate-800">
                                            {profile?.address ||
                                                "Not provided"}
                                        </dd>
                                    </div>

                                </dl>

                            </section>


                            <section>

                                <div className="mb-4 flex items-end justify-between gap-4">

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            My Children
                                        </p>

                                        <h2 className="mt-1 text-lg font-semibold text-slate-900">
                                            Linked Students
                                        </h2>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Children officially linked to your Parent account.
                                        </p>
                                    </div>


                                    <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm">
                                        {students.length}
                                    </span>

                                </div>


                                {students.length ===
                                0 ? (
                                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">

                                        <h3 className="text-sm font-semibold text-slate-800">
                                            No child linked yet
                                        </h3>

                                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                                            Your account is active, but no Student has been linked to it yet.
                                        </p>

                                        <p className="mt-2 text-xs text-slate-400">
                                            Please contact the school Administrator for assistance.
                                        </p>

                                    </div>
                                ) : (
                                    <div className="grid gap-4 md:grid-cols-2">

                                        {students.map(
                                            (
                                                relationship
                                            ) => {
                                                const student =
                                                    relationship.student;

                                                const attendanceItem =
                                                    findStudentAttendance(
                                                        student?.id
                                                    );

                                                return (
                                                    <article
                                                        key={
                                                            relationship.id
                                                        }
                                                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                                                    >

                                                        <div className="flex items-start justify-between gap-3">

                                                            <div className="flex min-w-0 items-center gap-3">

                                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-sm font-semibold text-white">
                                                                    {student
                                                                        ?.firstName
                                                                        ?.charAt(
                                                                            0
                                                                        )
                                                                        ?.toUpperCase() ||
                                                                        "S"}
                                                                </div>


                                                                <div className="min-w-0">

                                                                    <h3 className="truncate text-base font-semibold text-slate-900">
                                                                        {getStudentName(
                                                                            student
                                                                        )}
                                                                    </h3>

                                                                    <p className="mt-1 text-xs text-slate-500">
                                                                        Admission No:{" "}
                                                                        {student?.admissionNo ||
                                                                            "—"}
                                                                    </p>

                                                                </div>

                                                            </div>


                                                            {relationship.isPrimary && (
                                                                <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                                    Primary
                                                                </span>
                                                            )}

                                                        </div>


                                                        <div className="mt-5 border-t border-slate-100 pt-4">

                                                            <p className="text-xs font-medium text-slate-400">
                                                                Today's Attendance
                                                            </p>


                                                            {schoolDay &&
                                                            !schoolDay.isSchoolDay ? (
                                                                <span className="mt-2 inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                                                    School Closed •{" "}
                                                                    {schoolDay.title ||
                                                                        "Closed"}
                                                                </span>
                                                            ) : (
                                                                <span
                                                                    className={[
                                                                        "mt-2 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold",
                                                                        getAttendanceClass(
                                                                            attendanceItem
                                                                        ),
                                                                    ].join(
                                                                        " "
                                                                    )}
                                                                >
                                                                    {getAttendanceText(
                                                                        attendanceItem
                                                                    )}
                                                                </span>
                                                            )}

                                                        </div>


                                                        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">

                                                            <div>
                                                                <dt className="text-xs text-slate-400">
                                                                    Relationship
                                                                </dt>

                                                                <dd className="mt-1 text-sm font-medium text-slate-700">
                                                                    {relationship.relationship ||
                                                                        "—"}
                                                                </dd>
                                                            </div>


                                                            <div>
                                                                <dt className="text-xs text-slate-400">
                                                                    Gender
                                                                </dt>

                                                                <dd className="mt-1 text-sm font-medium text-slate-700">
                                                                    {formatText(
                                                                        student?.gender
                                                                    )}
                                                                </dd>
                                                            </div>


                                                            <div>
                                                                <dt className="text-xs text-slate-400">
                                                                    Status
                                                                </dt>

                                                                <dd className="mt-1 text-sm font-medium text-slate-700">
                                                                    {formatText(
                                                                        student?.status
                                                                    )}
                                                                </dd>
                                                            </div>


                                                            <div>
                                                                <dt className="text-xs text-slate-400">
                                                                    Contact
                                                                </dt>

                                                                <dd className="mt-1 text-sm font-medium text-slate-700">
                                                                    {relationship.phone ||
                                                                        profile?.phone ||
                                                                        "—"}
                                                                </dd>
                                                            </div>

                                                        </dl>

                                                    </article>
                                                );
                                            }
                                        )}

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
