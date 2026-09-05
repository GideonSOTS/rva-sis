/**
 * Link Parent Form
 *
 * Allows an administrator to link an existing parent account
 * to a student through the StudentParent relationship.
 *
 * The form keeps the existing backend contract unchanged:
 * parentId, relationship, phone and isPrimary.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    getParents,
} from "../../api/parents.api.js";


const RELATIONSHIP_OPTIONS = [
    "Mother",
    "Father",
    "Guardian",
    "Grandmother",
    "Grandfather",
    "Aunt",
    "Uncle",
    "Brother",
    "Sister",
    "Other",
];


// Displays the parent-to-student linking form.
export default function LinkParentForm({
    onSubmit,
    submitting,
    onCancel,
}) {
    const [
        parents,
        setParents,
    ] = useState([]);

    const [
        loadingParents,
        setLoadingParents,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState("");

    const [
        parentId,
        setParentId,
    ] = useState("");

    const [
        relationship,
        setRelationship,
    ] = useState("");

    const [
        phone,
        setPhone,
    ] = useState("");

    const [
        isPrimary,
        setIsPrimary,
    ] = useState(false);


    const selectedParent =
        useMemo(
            () =>
                parents.find(
                    (parent) =>
                        String(
                            parent.id
                        ) ===
                        String(
                            parentId
                        )
                ) ?? null,
            [
                parents,
                parentId,
            ]
        );


    useEffect(() => {
        let cancelled =
            false;


        // Loads available parent accounts for linking.
        async function loadParents() {
            try {
                const result =
                    await getParents();

                if (
                    cancelled
                ) {
                    return;
                }

                setParents(
                    result.parents ??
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

                setError(
                    loadError.message ||
                    "Unable to load parents."
                );
            } finally {
                if (
                    !cancelled
                ) {
                    setLoadingParents(
                        false
                    );
                }
            }
        }


        loadParents();


        return () => {
            cancelled =
                true;
        };
    }, []);


    // Updates the selected parent and prefills the available phone number.
    function handleParentChange(
        event
    ) {
        const value =
            event.target.value;

        setParentId(
            value
        );

        const parent =
            parents.find(
                (item) =>
                    String(
                        item.id
                    ) ===
                    value
            );

        setPhone(
            parent
                ?.parentProfile
                ?.phone ??
            ""
        );

        if (
            error
        ) {
            setError("");
        }
    }


    // Updates the relationship selected for the student.
    function handleRelationshipChange(
        event
    ) {
        setRelationship(
            event.target.value
        );

        if (
            error
        ) {
            setError("");
        }
    }


    // Updates the relationship contact phone number.
    function handlePhoneChange(
        event
    ) {
        setPhone(
            event.target.value
        );
    }


    // Updates whether this parent is the student's primary contact.
    function handlePrimaryChange(
        event
    ) {
        setIsPrimary(
            event.target.checked
        );
    }


    // Validates and submits the StudentParent relationship.
    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !parentId
        ) {
            setError(
                "Please select a parent or guardian."
            );

            return;
        }


        if (
            !relationship
        ) {
            setError(
                "Please select the relationship to the student."
            );

            return;
        }


        const payload = {
            parentId:
                Number(
                    parentId
                ),

            relationship,

            isPrimary,
        };


        if (
            phone.trim()
        ) {
            payload.phone =
                phone.trim();
        }


        setError("");

        onSubmit(
            payload
        );
    }


    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:px-6">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Parent Relationship
                        </p>

                        <h3 className="mt-1 text-lg font-semibold text-slate-900">
                            Link Parent / Guardian
                        </h3>

                        <p className="mt-1 text-sm leading-5 text-slate-500">
                            Select an existing parent account and define their relationship to this student.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={
                            onCancel
                        }
                        disabled={
                            submitting
                        }
                        className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Close
                    </button>
                </div>
            </div>


            <form
                onSubmit={
                    handleSubmit
                }
                className="space-y-5 p-5 sm:p-6"
            >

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


                {loadingParents ? (
                    <div className="space-y-3">
                        <div className="h-11 animate-pulse rounded-xl bg-slate-100" />

                        <div className="h-11 animate-pulse rounded-xl bg-slate-100" />

                        <div className="h-20 animate-pulse rounded-xl bg-slate-100" />
                    </div>
                ) : (
                    <>
                        <div>
                            <label
                                htmlFor="parentId"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Parent / Guardian
                            </label>

                            <select
                                id="parentId"
                                value={
                                    parentId
                                }
                                onChange={
                                    handleParentChange
                                }
                                disabled={
                                    submitting
                                }
                                required
                                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                            >
                                <option value="">
                                    Select a registered parent
                                </option>

                                {parents.map(
                                    (
                                        parent
                                    ) => (
                                        <option
                                            key={
                                                parent.id
                                            }
                                            value={
                                                parent.id
                                            }
                                        >
                                            {
                                                parent.name
                                            }
                                            {" — "}
                                            {
                                                parent.email
                                            }
                                        </option>
                                    )
                                )}
                            </select>

                            <p className="mt-1.5 text-xs text-slate-400">
                                Only existing parent accounts can be linked.
                            </p>
                        </div>


                        {selectedParent && (
                            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    Selected Parent
                                </p>

                                <div className="mt-3 flex items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-sm font-semibold text-white">
                                        {selectedParent
                                            .name
                                            ?.charAt(
                                                0
                                            )
                                            ?.toUpperCase() ||
                                            "P"}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-slate-900">
                                            {
                                                selectedParent.name
                                            }
                                        </p>

                                        <p className="truncate text-xs text-slate-500">
                                            {
                                                selectedParent.email
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}


                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="relationship"
                                    className="mb-1.5 block text-sm font-medium text-slate-700"
                                >
                                    Relationship
                                </label>

                                <select
                                    id="relationship"
                                    value={
                                        relationship
                                    }
                                    onChange={
                                        handleRelationshipChange
                                    }
                                    disabled={
                                        submitting
                                    }
                                    required
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                                >
                                    <option value="">
                                        Select relationship
                                    </option>

                                    {RELATIONSHIP_OPTIONS.map(
                                        (
                                            option
                                        ) => (
                                            <option
                                                key={
                                                    option
                                                }
                                                value={
                                                    option
                                                }
                                            >
                                                {
                                                    option
                                                }
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>


                            <div>
                                <label
                                    htmlFor="phone"
                                    className="mb-1.5 block text-sm font-medium text-slate-700"
                                >
                                    Contact Phone
                                </label>

                                <input
                                    id="phone"
                                    type="tel"
                                    value={
                                        phone
                                    }
                                    onChange={
                                        handlePhoneChange
                                    }
                                    disabled={
                                        submitting
                                    }
                                    placeholder="080..."
                                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:bg-slate-100"
                                />

                                <p className="mt-1.5 text-xs text-slate-400">
                                    Uses the parent's profile number when available.
                                </p>
                            </div>
                        </div>


                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                            <input
                                type="checkbox"
                                checked={
                                    isPrimary
                                }
                                onChange={
                                    handlePrimaryChange
                                }
                                disabled={
                                    submitting
                                }
                                className="mt-0.5 h-4 w-4 rounded border-slate-300"
                            />

                            <span>
                                <span className="block text-sm font-medium text-slate-800">
                                    Primary Parent / Guardian
                                </span>

                                <span className="mt-1 block text-xs leading-5 text-slate-500">
                                    Mark this parent as the student's primary school contact.
                                </span>
                            </span>
                        </label>


                        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={
                                    onCancel
                                }
                                disabled={
                                    submitting
                                }
                                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={
                                    submitting ||
                                    loadingParents
                                }
                                className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting
                                    ? "Linking Parent..."
                                    : "Link Parent / Guardian"}
                            </button>
                        </div>
                    </>
                )}

            </form>
        </section>
    );
}
