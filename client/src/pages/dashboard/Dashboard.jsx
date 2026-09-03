/**
 * School Dashboard Page
 *
 * Serves as the operational home screen of the RVA School
 * Information System.
 *
 * ADMIN and TEACHER users receive live academic statistics from:
 * - Academic Years
 * - Terms
 * - Students
 * - Classes
 * - Subjects
 * - Enrollments
 * - Assessments
 *
 * PARENT users intentionally do not request these administrative
 * APIs because the current backend does not authorize Parent access
 * to them.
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
    getSubjects,
} from "../../api/subjects.api.js";

import {
    getStudents,
} from "../../api/students.api.js";

import {
    getEnrollments,
} from "../../api/enrollments.api.js";

import {
    getAssessments,
} from "../../api/assessments.api.js";


// Returns a friendly display name for the signed-in user.
function getUserDisplayName(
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

    return "there";
}


// Returns the quick navigation actions appropriate for the user's role.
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

                description:
                    "Manage student profiles.",

                to:
                    "/students",
            },
            {
                label:
                    "Enrollments",

                description:
                    "Place students into classes.",

                to:
                    "/enrollments",
            },
            {
                label:
                    "Attendance",

                description:
                    "Manage student attendance.",

                to:
                    "/attendance",
            },
            {
                label:
                    "Assessments",

                description:
                    "Create and manage assessments.",

                to:
                    "/assessments",
            },
            {
                label:
                    "Score Entry",

                description:
                    "Record assessment scores.",

                to:
                    "/scores",
            },
            {
                label:
                    "Results",

                description:
                    "Review student results.",

                to:
                    "/results",
            },
            {
                label:
                    "Academic Years",

                description:
                    "Manage school sessions.",

                to:
                    "/academic-years",
            },
            {
                label:
                    "Classes",

                description:
                    "Manage school classes.",

                to:
                    "/classes",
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

                description:
                    "View student profiles.",

                to:
                    "/students",
            },
            {
                label:
                    "Attendance",

                description:
                    "Record student attendance.",

                to:
                    "/attendance",
            },
            {
                label:
                    "Assessments",

                description:
                    "View available assessments.",

                to:
                    "/assessments",
            },
            {
                label:
                    "Score Entry",

                description:
                    "Enter student scores.",

                to:
                    "/scores",
            },
            {
                label:
                    "Results",

                description:
                    "Review student results.",

                to:
                    "/results",
            },
        ];
    }

    return [];
}


// Displays the main RVA SIS operational Dashboard.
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
        subjects: 0,
        enrollments: 0,
        assessments: 0,
    });


    const quickActions =
        getQuickActions(
            user?.role
        );


    useEffect(() => {
        /*
         * Parent users currently have no authorization for the
         * administrative APIs used by this Dashboard.
         *
         * Skipping the requests prevents unnecessary 403 responses.
         */
        if (
            !academicUser
        ) {
            return undefined;
        }

        let cancelled =
            false;


        // Loads the current academic context and Dashboard statistics.
        async function loadDashboard() {
            try {
                setError("");

                /*
                 * These datasets do not depend on the current Term,
                 * so they can be requested together.
                 */
                const [
                    academicYearResponse,
                    classResponse,
                    subjectResponse,
                    studentResponse,
                ] =
                    await Promise.all([
                        getAcademicYears(),

                        getClasses({
                            status:
                                "ACTIVE",
                        }),

                        getSubjects({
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
                    academicYearResponse
                        .academicYears ??
                    [];

                const activeClasses =
                    classResponse
                        .classes ??
                    [];

                const activeSubjects =
                    subjectResponse
                        .subjects ??
                    [];

                const activeStudentTotal =
                    studentResponse
                        .pagination
                        ?.total ??
                    studentResponse
                        .students
                        ?.length ??
                    0;


                const activeAcademicYear =
                    academicYears.find(
                        (academicYear) =>
                            academicYear
                                .isCurrent
                    ) ??
                    null;


                setCurrentAcademicYear(
                    activeAcademicYear
                );


                /*
                 * Without a current Academic Year there is no reliable
                 * current-Term context for Enrollment or Assessment totals.
                 */
                if (
                    !activeAcademicYear
                ) {
                    setStatistics({
                        students:
                            activeStudentTotal,

                        classes:
                            activeClasses.length,

                        subjects:
                            activeSubjects.length,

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
                            activeAcademicYear.id,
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

                const activeTerm =
                    terms.find(
                        (term) =>
                            term.isCurrent
                    ) ??
                    null;


                setCurrentTerm(
                    activeTerm
                );


                /*
                 * Enrollment and Assessment statistics are intentionally
                 * tied to the current Term rather than every historical record.
                 */
                if (
                    !activeTerm
                ) {
                    setStatistics({
                        students:
                            activeStudentTotal,

                        classes:
                            activeClasses.length,

                        subjects:
                            activeSubjects.length,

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
                                activeAcademicYear.id,

                            termId:
                                activeTerm.id,

                            status:
                                "ACTIVE",
                        }),

                        getAssessments({
                            termId:
                                activeTerm.id,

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
                        activeStudentTotal,

                    classes:
                        activeClasses.length,

                    subjects:
                        activeSubjects.length,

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
            <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">

                    <header className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Royal Vision Academy
                                </p>

                                <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                                    Welcome,{" "}
                                    {
                                        getUserDisplayName(
                                            user
                                        )
                                    }
                                </h1>

                                <p className="mt-2 text-sm text-gray-600">
                                    Here is your school information overview.
                                </p>
                            </div>

                            <div className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                    Signed in as
                                </p>

                                <p className="mt-1 text-lg font-semibold text-gray-900">
                                    {
                                        user?.role ??
                                        "User"
                                    }
                                </p>
                            </div>
                        </div>
                    </header>


                    {academicUser && (
                        <>
                            <section className="grid gap-4 md:grid-cols-2">
                                <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        Current Academic Year
                                    </p>

                                    <p className="mt-2 text-xl font-bold text-gray-900">
                                        {loading
                                            ? "Loading..."
                                            : currentAcademicYear
                                            ? currentAcademicYear.name
                                            : "Not Set"}
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        {currentAcademicYear
                                            ? "Current school session"
                                            : "An administrator should set the current Academic Year."}
                                    </p>
                                </article>


                                <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        Current Term
                                    </p>

                                    <p className="mt-2 text-xl font-bold text-gray-900">
                                        {loading
                                            ? "Loading..."
                                            : currentTerm
                                            ? currentTerm.name
                                            : "Not Set"}
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        {currentTerm
                                            ? "Current academic reporting period"
                                            : "A current Term has not been selected."}
                                    </p>
                                </article>
                            </section>


                            {error && (
                                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                    <strong>
                                        Dashboard data could not be fully loaded.
                                    </strong>

                                    <p className="mt-1">
                                        {error}
                                    </p>
                                </div>
                            )}


                            {!loading &&
                                !error &&
                                (!currentAcademicYear ||
                                    !currentTerm) && (
                                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                                        {!currentAcademicYear
                                            ? "No current Academic Year is configured. Current-term statistics will remain unavailable until one is set."
                                            : "No current Term is configured for the current Academic Year. Enrollment and Assessment statistics will remain unavailable until one is set."}
                                    </div>
                                )}


                            <section>
                                <div className="mb-4">
                                    <h2 className="text-lg font-semibold text-gray-900">
                                        School Overview
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Current operational statistics.
                                    </p>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                                    <DashboardStatCard
                                        label="Active Students"
                                        value={
                                            statistics.students
                                        }
                                        description="Students currently active in the system."
                                        loading={
                                            loading
                                        }
                                    />

                                    <DashboardStatCard
                                        label="Active Classes"
                                        value={
                                            statistics.classes
                                        }
                                        description="Available active school classes."
                                        loading={
                                            loading
                                        }
                                    />

                                    <DashboardStatCard
                                        label="Active Subjects"
                                        value={
                                            statistics.subjects
                                        }
                                        description="Subjects currently available."
                                        loading={
                                            loading
                                        }
                                    />

                                    <DashboardStatCard
                                        label="Enrollments"
                                        value={
                                            statistics.enrollments
                                        }
                                        description="Active enrollments in the current Term."
                                        loading={
                                            loading
                                        }
                                    />

                                    <DashboardStatCard
                                        label="Assessments"
                                        value={
                                            statistics.assessments
                                        }
                                        description="Active assessments in the current Term."
                                        loading={
                                            loading
                                        }
                                    />
                                </div>
                            </section>
                        </>
                    )}


                    {user?.role ===
                        "PARENT" && (
                        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Parent Dashboard
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                Your account is connected to the parent portal. Student-specific academic information will appear here as parent-facing features are connected.
                            </p>
                        </section>
                    )}


                    {quickActions.length >
                        0 && (
                        <section>
                            <div className="mb-4">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Quick Actions
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Jump directly to frequently used modules.
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {quickActions.map(
                                    (
                                        action
                                    ) => (
                                        <Link
                                            key={
                                                action.to
                                            }
                                            to={
                                                action.to
                                            }
                                            className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md"
                                        >
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">
                                                        {
                                                            action.label
                                                        }
                                                    </h3>

                                                    <p className="mt-1 text-sm text-gray-500">
                                                        {
                                                            action.description
                                                        }
                                                    </p>
                                                </div>

                                                <span className="text-lg text-gray-400 transition group-hover:translate-x-1 group-hover:text-gray-700">
                                                    →
                                                </span>
                                            </div>
                                        </Link>
                                    )
                                )}
                            </div>
                        </section>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
