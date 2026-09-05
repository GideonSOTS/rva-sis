/**
 * RVA SIS Dashboard
 *
 * Provides a lightweight and intuitive home page for the
 * School Information System.
 *
 * The Dashboard focuses only on useful information:
 * - current Academic Year and Term
 * - key school statistics
 * - common daily actions
 * - administrative school setup
 *
 * Parent users are kept separate because the current backend
 * does not authorize them to access administrative statistics.
 */

import {
    useEffect,
    useState,
} from "react";

import {
    Link,
} from "react-router-dom";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import DashboardStatCard from
    "../../components/dashboard/DashboardStatCard.jsx";

import {
    useAuth,
} from "../../hooks/useAuth.js";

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
    getEnrollments,
} from "../../api/enrollments.api.js";

import {
    getAssessments,
} from "../../api/assessments.api.js";



// Returns the most useful display name available for the signed-in user.
function getDisplayName(
    user
) {
    if (
        user?.name
    ) {
        return user.name;
    }

    if (
        user?.firstName
    ) {
        return user.firstName;
    }

    return "User";
}


// Returns a time-appropriate greeting.
function getGreeting() {
    const hour =
        new Date()
            .getHours();

    if (
        hour <
        12
    ) {
        return "Good morning";
    }

    if (
        hour <
        17
    ) {
        return "Good afternoon";
    }

    return "Good evening";
}


// Formats today's date for the Dashboard heading.
function getToday() {
    return new Intl.DateTimeFormat(
        "en-NG",
        {
            weekday:
                "long",

            day:
                "numeric",

            month:
                "long",
        }
    ).format(
        new Date()
    );
}


// Returns the common daily actions available to the signed-in role.
function getQuickActions(
    role
) {
    if (
        role ===
        "ADMIN"
    ) {
        return [
            {
                label:
                    "Students",

                to:
                    "/students",
            },
            {
                label:
                    "Enroll Students",

                to:
                    "/enrollments",
            },
            {
                label:
                    "Attendance",

                to:
                    "/attendance",
            },
            {
                label:
                    "Assessments",

                to:
                    "/assessments",
            },
            {
                label:
                    "Enter Scores",

                to:
                    "/scores",
            },
            {
                label:
                    "Results",

                to:
                    "/results",
            },
        ];
    }

    if (
        role ===
        "TEACHER"
    ) {
        return [
            {
                label:
                    "Students",

                to:
                    "/students",
            },
            {
                label:
                    "Attendance",

                to:
                    "/attendance",
            },
            {
                label:
                    "Assessments",

                to:
                    "/assessments",
            },
            {
                label:
                    "Enter Scores",

                to:
                    "/scores",
            },
            {
                label:
                    "Results",

                to:
                    "/results",
            },
        ];
    }

    return [];
}


// Returns administrative setup links.
function getSetupActions(
    role
) {
    if (
        role !==
        "ADMIN"
    ) {
        return [];
    }

    return [
        {
            label:
                "Academic Year",

            to:
                "/academic-years",
        },
        {
            label:
                "Terms",

            to:
                "/terms",
        },
        {
            label:
                "Classes",

            to:
                "/classes",
        },
        {
            label:
                "Subjects",

            to:
                "/subjects",
        },
    ];
}


// Displays one simple and obvious navigation shortcut.
function ActionLink({
    action,
}) {
    return (
        <Link
            to={
                action.to
            }
            className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-4 py-3.5 transition hover:border-slate-300 hover:bg-white"
        >
            <span className="text-sm font-medium text-slate-800">
                {
                    action.label
                }
            </span>

            <span className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-700">
                →
            </span>
        </Link>
    );
}


// Displays the lightweight RVA SIS home Dashboard.
export default function Dashboard() {
    const {
        user,
    } = useAuth();

    const academicUser =
        user?.role ===
            "ADMIN" ||
        user?.role ===
            "TEACHER";

    const [
        loading,
        setLoading,
    ] = useState(
        academicUser
    );

    const [
        error,
        setError,
    ] = useState("");

    const [
        currentAcademicYear,
        setCurrentAcademicYear,
    ] = useState(null);

    const [
        currentTerm,
        setCurrentTerm,
    ] = useState(null);

    const [
        statistics,
        setStatistics,
    ] = useState({
        students: 0,
        classes: 0,
        enrollments: 0,
        assessments: 0,
    });


    const quickActions =
        getQuickActions(
            user?.role
        );

    const setupActions =
        getSetupActions(
            user?.role
        );


    useEffect(() => {
        if (
            !academicUser
        ) {
            return undefined;
        }

        let cancelled =
            false;


        // Loads the academic context and concise Dashboard statistics.
        async function loadDashboard() {
            try {
                setError("");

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
                            limit: 1,
                            status:
                                "ACTIVE",
                        }),
                    ]);


                if (
                    cancelled
                ) {
                    return;
                }


                const academicYears =
                    yearResponse
                        .academicYears ??
                    [];

                const classes =
                    classResponse
                        .classes ??
                    [];

                const studentTotal =
                    studentResponse
                        .pagination
                        ?.total ??
                    studentResponse
                        .students
                        ?.length ??
                    0;


                const academicYear =
                    academicYears.find(
                        (item) =>
                            item.isCurrent
                    ) ??
                    null;


                setCurrentAcademicYear(
                    academicYear
                );


                if (
                    !academicYear
                ) {
                    setStatistics({
                        students:
                            studentTotal,

                        classes:
                            classes.length,

                        enrollments:
                            0,

                        assessments:
                            0,
                    });

                    return;
                }


                const termResponse =
                    await getTerms({
                        academicYearId:
                            academicYear.id,
                    });


                if (
                    cancelled
                ) {
                    return;
                }


                const terms =
                    termResponse
                        .terms ??
                    [];

                const term =
                    terms.find(
                        (item) =>
                            item.isCurrent
                    ) ??
                    null;


                setCurrentTerm(
                    term
                );


                if (
                    !term
                ) {
                    setStatistics({
                        students:
                            studentTotal,

                        classes:
                            classes.length,

                        enrollments:
                            0,

                        assessments:
                            0,
                    });

                    return;
                }


                const [
                    enrollmentResponse,
                    assessmentResponse,
                ] =
                    await Promise.all([
                        getEnrollments({
                            academicYearId:
                                academicYear.id,

                            termId:
                                term.id,

                            status:
                                "ACTIVE",
                        }),

                        getAssessments({
                            termId:
                                term.id,

                            status:
                                "ACTIVE",
                        }),
                    ]);


                if (
                    cancelled
                ) {
                    return;
                }


                setStatistics({
                    students:
                        studentTotal,

                    classes:
                        classes.length,

                    enrollments:
                        enrollmentResponse
                            .enrollments
                            ?.length ??
                        0,

                    assessments:
                        assessmentResponse
                            .assessments
                            ?.length ??
                        0,
                });
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load Dashboard information."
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


        loadDashboard();


        return () => {
            cancelled = true;
        };
    }, [
        academicUser,
    ]);


    return (
        <AppLayout>
            <main className="min-h-screen bg-slate-100/80 p-4 sm:p-6">
                <div className="mx-auto max-w-6xl space-y-6">

                    {/* Simple welcome and academic context */}
                    <header className="rounded-2xl border border-slate-200 bg-white/80 p-5 sm:p-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-xs font-medium text-slate-500">
                                    {
                                        getToday()
                                    }
                                </p>

                                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                                    {
                                        getGreeting()
                                    }
                                    ,{" "}
                                    {
                                        getDisplayName(
                                            user
                                        )
                                    }
                                </h1>

                                <p className="mt-1 text-sm text-slate-500">
                                    Royal Vision Academy
                                </p>
                            </div>


                            {academicUser && (
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
                                        {loading
                                            ? "Loading..."
                                            : currentAcademicYear?.name ??
                                              "Academic Year Not Set"}
                                    </span>

                                    <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
                                        {loading
                                            ? "..."
                                            : currentTerm?.name ??
                                              "Term Not Set"}
                                    </span>
                                </div>
                            )}
                        </div>
                    </header>


                    {error && (
                        <div className="rounded-xl border border-red-200 bg-red-50/70 px-4 py-3 text-sm text-red-700">
                            {
                                error
                            }
                        </div>
                    )}


                    {academicUser && (
                        <>
                            {/* Compact school statistics */}
                            <section>
                                <h2 className="mb-3 text-sm font-semibold text-slate-800">
                                    Overview
                                </h2>

                                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                                    <DashboardStatCard
                                        label="Students"
                                        value={
                                            statistics.students
                                        }
                                        loading={
                                            loading
                                        }
                                    />

                                    <DashboardStatCard
                                        label="Classes"
                                        value={
                                            statistics.classes
                                        }
                                        loading={
                                            loading
                                        }
                                    />

                                    <DashboardStatCard
                                        label="Enrolled"
                                        value={
                                            statistics.enrollments
                                        }
                                        loading={
                                            loading
                                        }
                                    />

                                    <DashboardStatCard
                                        label="Assessments"
                                        value={
                                            statistics.assessments
                                        }
                                        loading={
                                            loading
                                        }
                                    />
                                </div>
                            </section>


                            {/* Most frequently used school operations */}
                            {quickActions.length >
                                0 && (
                                <section>
                                    <div className="mb-3">
                                        <h2 className="text-sm font-semibold text-slate-800">
                                            Quick Access
                                        </h2>

                                        <p className="mt-0.5 text-xs text-slate-500">
                                            Common school activities
                                        </p>
                                    </div>

                                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                        {quickActions.map(
                                            (
                                                action
                                            ) => (
                                                <ActionLink
                                                    key={
                                                        action.to
                                                    }
                                                    action={
                                                        action
                                                    }
                                                />
                                            )
                                        )}
                                    </div>
                                </section>
                            )}


                            {/* Less frequently used administrative setup */}
                            {setupActions.length >
                                0 && (
                                <section>
                                    <div className="mb-3">
                                        <h2 className="text-sm font-semibold text-slate-800">
                                            School Setup
                                        </h2>

                                        <p className="mt-0.5 text-xs text-slate-500">
                                            Academic structure and configuration
                                        </p>
                                    </div>

                                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                        {setupActions.map(
                                            (
                                                action
                                            ) => (
                                                <ActionLink
                                                    key={
                                                        action.to
                                                    }
                                                    action={
                                                        action
                                                    }
                                                />
                                            )
                                        )}
                                    </div>
                                </section>
                            )}
                        </>
                    )}


                    {user?.role ===
                        "PARENT" && (
                        <section className="rounded-2xl border border-slate-200 bg-white/80 p-5">
                            <h2 className="font-semibold text-slate-900">
                                Parent Portal
                            </h2>

                            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                                Your children's academic information will be available here as the Parent Portal modules are connected.
                            </p>
                        </section>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
