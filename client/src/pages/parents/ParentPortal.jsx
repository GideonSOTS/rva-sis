/**
 * Parent Portal
 *
 * Displays the authenticated parent's profile
 * and students linked through StudentParent.
 *
 * It does not use administrator or teacher-only
 * student endpoints.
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


// Builds the student's full display name.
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
    if (!value) {
        return "—";
    }

    const text =
        String(value)
            .toLowerCase();

    return (
        text.charAt(0)
            .toUpperCase() +
        text.slice(1)
    );
}


// Displays the authenticated parent's portal.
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


        // Loads the parent's profile and linked students.
        async function loadPortal() {
            const [
                profileResult,
                studentsResult,
            ] =
                await Promise.allSettled([
                    getMyParentProfile(),
                    getMyStudents(),
                ]);

            if (cancelled) {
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


            setLoading(false);
        }


        loadPortal();


        return () => {
            cancelled =
                true;
        };
    }, []);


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
                            View your profile and children linked to your account.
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
                                            {user?.name || "Parent"}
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
                                            {user?.email || "—"}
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
                                            Children officially linked to your parent account.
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
                                            Your account is active, but no student has been linked to it yet.
                                        </p>

                                        <p className="mt-2 text-xs text-slate-400">
                                            Please contact the school administrator for assistance.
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
