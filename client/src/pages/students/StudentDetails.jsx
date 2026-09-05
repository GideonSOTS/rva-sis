/**
 * Student Details Page
 *
 * Displays a student's profile and the parents/guardians
 * currently linked to the student.
 *
 * Administrators can link an existing Parent account using
 * the StudentParent relationship.
 */

import {
    useEffect,
    useState,
} from "react";

import {
    Link,
    useParams,
} from "react-router-dom";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import LinkParentForm from
    "../../components/students/LinkParentForm.jsx";

import {
    addStudentParent,
    getStudentById,
    getStudentParents,
} from "../../api/students.api.js";

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Builds the student's readable full name.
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


// Formats a general uppercase enum-like value for display.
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
        text
            .charAt(0)
            .toUpperCase() +
        text.slice(1)
    );
}


// Formats the student's date of birth.
function formatDate(
    value
) {
    if (
        !value
    ) {
        return "—";
    }

    return new Date(
        value
    ).toLocaleDateString();
}


// Displays the student profile and Parent relationships.
export default function StudentDetails() {
    const {
        id,
    } = useParams();

    const {
        user,
    } = useAuth();

    const [
        student,
        setStudent,
    ] = useState(null);

    const [
        parents,
        setParents,
    ] = useState([]);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState("");

    const [
        showLinkForm,
        setShowLinkForm,
    ] = useState(false);

    const [
        linkingParent,
        setLinkingParent,
    ] = useState(false);

    const [
        linkError,
        setLinkError,
    ] = useState("");


    // Reloads the Parent relationships after a successful link.
    async function loadParents() {
        const parentsData =
            await getStudentParents(
                id
            );

        setParents(
            parentsData.parents ??
            []
        );
    }


    // Links an existing Parent account to this student.
    async function handleLinkParent(
        relationshipData
    ) {
        try {
            setLinkingParent(
                true
            );

            setLinkError("");

            await addStudentParent(
                id,
                relationshipData
            );

            await loadParents();

            setShowLinkForm(
                false
            );
        } catch (
            linkParentError
        ) {
            console.error(
                linkParentError
            );

            setLinkError(
                linkParentError.message ||
                "Unable to link parent."
            );
        } finally {
            setLinkingParent(
                false
            );
        }
    }


    // Opens the Parent linking form.
    function handleOpenLinkForm() {
        setLinkError("");

        setShowLinkForm(
            true
        );
    }


    // Closes the Parent linking form.
    function handleCloseLinkForm() {
        setLinkError("");

        setShowLinkForm(
            false
        );
    }


    useEffect(() => {
        let cancelled =
            false;


        // Loads the student and existing Parent relationships.
        async function loadStudentDetails() {
            try {
                const [
                    studentData,
                    parentsData,
                ] =
                    await Promise.all([
                        getStudentById(
                            id
                        ),

                        getStudentParents(
                            id
                        ),
                    ]);

                if (
                    cancelled
                ) {
                    return;
                }

                setStudent(
                    studentData.student ??
                    null
                );

                setParents(
                    parentsData.parents ??
                    []
                );
            } catch (
                loadError
            ) {
                if (
                    cancelled
                ) {
                    return;
                }

                console.error(
                    loadError
                );

                setError(
                    loadError.message ||
                    "Unable to load student details."
                );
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


        loadStudentDetails();


        return () => {
            cancelled =
                true;
        };
    }, [id]);


    return (
        <AppLayout>
            <main className="min-h-screen bg-slate-100/80 p-4 sm:p-6">
                <div className="mx-auto max-w-6xl space-y-6">

                    <header>
                        <Link
                            to="/students"
                            className="inline-flex items-center text-sm font-medium text-slate-500 transition hover:text-slate-900"
                        >
                            ← Back to Students
                        </Link>

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    Student Record
                                </p>

                                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                                    Student Details
                                </h1>

                                <p className="mt-1 text-sm text-slate-500">
                                    View student information and manage Parent / Guardian relationships.
                                </p>
                            </div>


                            {!loading &&
                                student && (
                                    <span className="w-fit rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
                                        {
                                            student.admissionNo
                                        }
                                    </span>
                                )}
                        </div>
                    </header>


                    {loading && (
                        <div className="space-y-4">
                            <div className="h-44 animate-pulse rounded-2xl bg-white" />

                            <div className="h-52 animate-pulse rounded-2xl bg-white" />
                        </div>
                    )}


                    {error && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {
                                error
                            }
                        </div>
                    )}


                    {!loading &&
                        !error &&
                        student && (
                            <>
                                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                    <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-base font-semibold text-white">
                                                {student
                                                    .firstName
                                                    ?.charAt(
                                                        0
                                                    )
                                                    ?.toUpperCase() ||
                                                    "S"}
                                            </div>

                                            <div>
                                                <h2 className="text-lg font-semibold text-slate-900">
                                                    {
                                                        getStudentName(
                                                            student
                                                        )
                                                    }
                                                </h2>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    {
                                                        student.admissionNo
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </div>


                                    <dl className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                                Admission Number
                                            </dt>

                                            <dd className="mt-1.5 text-sm font-medium text-slate-800">
                                                {
                                                    student.admissionNo
                                                }
                                            </dd>
                                        </div>


                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                                Gender
                                            </dt>

                                            <dd className="mt-1.5 text-sm font-medium text-slate-800">
                                                {
                                                    formatText(
                                                        student.gender
                                                    )
                                                }
                                            </dd>
                                        </div>


                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                                Date of Birth
                                            </dt>

                                            <dd className="mt-1.5 text-sm font-medium text-slate-800">
                                                {
                                                    formatDate(
                                                        student.dateOfBirth
                                                    )
                                                }
                                            </dd>
                                        </div>


                                        <div>
                                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                                Status
                                            </dt>

                                            <dd className="mt-1.5">
                                                <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                    {
                                                        formatText(
                                                            student.status
                                                        )
                                                    }
                                                </span>
                                            </dd>
                                        </div>


                                        {student.address && (
                                            <div className="sm:col-span-2 lg:col-span-4">
                                                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                                    Residential Address
                                                </dt>

                                                <dd className="mt-1.5 text-sm leading-6 text-slate-700">
                                                    {
                                                        student.address
                                                    }
                                                </dd>
                                            </div>
                                        )}
                                    </dl>
                                </section>


                                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                    <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                                Family Contacts
                                            </p>

                                            <h2 className="mt-1 text-lg font-semibold text-slate-900">
                                                Parents / Guardians
                                            </h2>

                                            <p className="mt-1 text-sm text-slate-500">
                                                {
                                                    parents.length
                                                }
                                                {" "}
                                                linked
                                                {
                                                    parents.length ===
                                                    1
                                                        ? " contact"
                                                        : " contacts"
                                                }
                                            </p>
                                        </div>


                                        {user?.role ===
                                            "ADMIN" &&
                                            !showLinkForm && (
                                                <button
                                                    type="button"
                                                    onClick={
                                                        handleOpenLinkForm
                                                    }
                                                    className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900"
                                                >
                                                    + Link Parent / Guardian
                                                </button>
                                            )}
                                    </div>


                                    {linkError && (
                                        <div className="mx-5 mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:mx-6">
                                            {
                                                linkError
                                            }
                                        </div>
                                    )}


                                    {parents.length ===
                                    0 ? (
                                        <div className="px-5 py-10 text-center sm:px-6">
                                            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg">
                                                👤
                                            </div>

                                            <h3 className="mt-3 text-sm font-semibold text-slate-800">
                                                No parent or guardian linked
                                            </h3>

                                            <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-500">
                                                Link an existing Parent account to make this student's information available in the Parent Portal.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full divide-y divide-slate-200">
                                                <thead className="bg-slate-50/70">
                                                    <tr>
                                                        <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-6">
                                                            Parent
                                                        </th>

                                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                            Relationship
                                                        </th>

                                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                            Phone
                                                        </th>

                                                        <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-6">
                                                            Contact Type
                                                        </th>
                                                    </tr>
                                                </thead>


                                                <tbody className="divide-y divide-slate-100">
                                                    {parents.map(
                                                        (
                                                            relationship
                                                        ) => (
                                                            <tr
                                                                key={
                                                                    relationship.id
                                                                }
                                                                className="hover:bg-slate-50/70"
                                                            >
                                                                <td className="px-5 py-4 sm:px-6">
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-700">
                                                                            {relationship
                                                                                .parent
                                                                                ?.name
                                                                                ?.charAt(
                                                                                    0
                                                                                )
                                                                                ?.toUpperCase() ||
                                                                                "P"}
                                                                        </div>

                                                                        <div>
                                                                            <p className="text-sm font-medium text-slate-900">
                                                                                {
                                                                                    relationship
                                                                                        .parent
                                                                                        ?.name
                                                                                }
                                                                            </p>

                                                                            <p className="mt-0.5 text-xs text-slate-500">
                                                                                {
                                                                                    relationship
                                                                                        .parent
                                                                                        ?.email
                                                                                }
                                                                            </p>
                                                                        </div>
                                                                    </div>
                                                                </td>


                                                                <td className="px-4 py-4 text-sm text-slate-700">
                                                                    {
                                                                        relationship.relationship
                                                                    }
                                                                </td>


                                                                <td className="px-4 py-4 text-sm text-slate-700">
                                                                    {
                                                                        relationship.phone ||
                                                                        "—"
                                                                    }
                                                                </td>


                                                                <td className="px-5 py-4 text-right sm:px-6">
                                                                    {relationship.isPrimary ? (
                                                                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                                            Primary
                                                                        </span>
                                                                    ) : (
                                                                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                                                            Additional
                                                                        </span>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        )
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </section>


                                {user?.role ===
                                    "ADMIN" &&
                                    showLinkForm && (
                                        <LinkParentForm
                                            onSubmit={
                                                handleLinkParent
                                            }
                                            submitting={
                                                linkingParent
                                            }
                                            onCancel={
                                                handleCloseLinkForm
                                            }
                                        />
                                    )}
                            </>
                        )}
                </div>
            </main>
        </AppLayout>
    );
}
