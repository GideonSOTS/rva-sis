/**
 * Parent Wards Panel
 *
 * Displays students connected to a selected parent account.
 *
 * Relationship information comes directly from StudentParent,
 * preserving the existing verified relationship architecture.
 */

import {
    Link,
} from "react-router-dom";


// Builds a student's readable full name.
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


// Displays wards linked to the selected parent.
export default function ParentWards({
    parent,
    relationships = [],
    loading = false,
    error = "",
    onClose,
}) {
    if (
        !parent
    ) {
        return null;
    }


    return (
        <aside className="rounded-2xl border border-slate-200 bg-white/90">
            <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Parent Details
                    </p>

                    <h3 className="mt-1 text-base font-semibold text-slate-900">
                        {
                            parent.name
                        }
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        {
                            parent.email
                        }
                    </p>
                </div>

                <button
                    type="button"
                    onClick={
                        onClose
                    }
                    className="rounded-lg px-2.5 py-1.5 text-sm text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                >
                    Close
                </button>
            </div>


            <div className="p-5">
                <div className="mb-5 rounded-xl bg-slate-100/70 p-4">
                    <p className="text-xs font-medium text-slate-500">
                        Phone
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-800">
                        {parent
                            .parentProfile
                            ?.phone ||
                            "Not provided"}
                    </p>
                </div>


                <div className="mb-3 flex items-center justify-between">
                    <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                            Linked Wards
                        </h4>

                        <p className="mt-0.5 text-xs text-slate-500">
                            Students officially connected to this parent.
                        </p>
                    </div>

                    {!loading &&
                        !error && (
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                {
                                    relationships.length
                                }
                            </span>
                        )}
                </div>


                {loading && (
                    <div className="space-y-3">
                        {[1, 2].map(
                            (
                                item
                            ) => (
                                <div
                                    key={
                                        item
                                    }
                                    className="h-20 animate-pulse rounded-xl bg-slate-100"
                                />
                            )
                        )}
                    </div>
                )}


                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {
                            error
                        }
                    </div>
                )}


                {!loading &&
                    !error &&
                    relationships.length ===
                        0 && (
                        <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center">
                            <p className="text-sm font-medium text-slate-700">
                                No ward linked
                            </p>

                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                Link this parent from the student's profile.
                            </p>
                        </div>
                    )}


                {!loading &&
                    !error &&
                    relationships.length >
                        0 && (
                        <div className="space-y-3">
                            {relationships.map(
                                (
                                    relationship
                                ) => (
                                    <article
                                        key={
                                            relationship.id
                                        }
                                        className="rounded-xl border border-slate-200 p-4"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900">
                                                    {
                                                        getStudentName(
                                                            relationship.student
                                                        )
                                                    }
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    Admission No:{" "}
                                                    {
                                                        relationship
                                                            .student
                                                            ?.admissionNo
                                                    }
                                                </p>
                                            </div>

                                            {relationship.isPrimary && (
                                                <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                    Primary
                                                </span>
                                            )}
                                        </div>


                                        <dl className="mt-4 grid grid-cols-2 gap-3">
                                            <div>
                                                <dt className="text-xs text-slate-400">
                                                    Relationship
                                                </dt>

                                                <dd className="mt-0.5 text-sm font-medium text-slate-700">
                                                    {
                                                        relationship.relationship
                                                    }
                                                </dd>
                                            </div>

                                            <div>
                                                <dt className="text-xs text-slate-400">
                                                    Contact
                                                </dt>

                                                <dd className="mt-0.5 text-sm font-medium text-slate-700">
                                                    {relationship.phone ||
                                                        parent
                                                            .parentProfile
                                                            ?.phone ||
                                                        "—"}
                                                </dd>
                                            </div>
                                        </dl>


                                        <div className="mt-4 border-t border-slate-100 pt-3">
                                            <Link
                                                to={`/students/${relationship.studentId}`}
                                                className="text-sm font-medium text-slate-700 hover:text-slate-950 hover:underline"
                                            >
                                                View student profile →
                                            </Link>
                                        </div>
                                    </article>
                                )
                            )}
                        </div>
                    )}
            </div>
        </aside>
    );
}
