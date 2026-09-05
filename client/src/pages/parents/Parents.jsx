/**
 * Parent Management Page
 *
 * Gives administrators a clear directory of registered parent
 * accounts and their linked students.
 *
 * Existing backend contracts are used exactly as implemented.
 * No unsupported parent-edit or delete operations are exposed.
 */

import {
    useEffect,
    useMemo,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import ParentSummary from
    "../../components/parents/ParentSummary.jsx";

import ParentTable from
    "../../components/parents/ParentTable.jsx";

import ParentWards from
    "../../components/parents/ParentWards.jsx";

import {
    getParents,
    getParentStudents,
} from "../../api/parents.api.js";


// Normalizes text before local Parent directory searching.
function normalizeText(
    value
) {
    return String(
        value ?? ""
    )
        .trim()
        .toLowerCase();
}


// Displays the administrative Parent directory.
export default function Parents() {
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
        search,
        setSearch,
    ] = useState("");

    const [
        selectedParent,
        setSelectedParent,
    ] = useState(null);

    const [
        wards,
        setWards,
    ] = useState([]);

    const [
        wardsLoading,
        setWardsLoading,
    ] = useState(false);

    const [
        wardsError,
        setWardsError,
    ] = useState("");


    const filteredParents =
        useMemo(
            () => {
                const query =
                    normalizeText(
                        search
                    );

                if (
                    !query
                ) {
                    return parents;
                }

                return parents.filter(
                    (
                        parent
                    ) => {
                        const searchableText = [
                            parent.name,
                            parent.email,
                            parent
                                .parentProfile
                                ?.phone,
                        ]
                            .map(
                                normalizeText
                            )
                            .join(
                                " "
                            );

                        return searchableText.includes(
                            query
                        );
                    }
                );
            },
            [
                parents,
                search,
            ]
        );


    useEffect(() => {
        let cancelled =
            false;


        // Loads all registered parents when the page opens.
        async function loadParents() {
            try {
                const response =
                    await getParents();

                if (
                    cancelled
                ) {
                    return;
                }

                setParents(
                    response.parents ??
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
                        "Unable to load parents."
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


        loadParents();


        return () => {
            cancelled =
                true;
        };
    }, []);


    // Loads students linked to a selected parent.
    async function handleViewParent(
        parent
    ) {
        setSelectedParent(
            parent
        );

        setWards(
            []
        );

        setWardsError(
            ""
        );

        setWardsLoading(
            true
        );

        try {
            const response =
                await getParentStudents(
                    parent.id
                );

            setWards(
                response.students ??
                []
            );
        } catch (
            loadError
        ) {
            setWardsError(
                loadError.message ||
                "Unable to load this parent's wards."
            );
        } finally {
            setWardsLoading(
                false
            );
        }
    }


    // Closes the Parent detail panel and clears its temporary state.
    function handleCloseParent() {
        setSelectedParent(
            null
        );

        setWards(
            []
        );

        setWardsError(
            ""
        );
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-slate-100/80 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">

                    {/* Page heading */}
                    <header>
                        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                            Parents
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Manage registered parents and view their linked wards.
                        </p>
                    </header>


                    {error && (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {
                                error
                            }
                        </div>
                    )}


                    {!error && (
                        <>
                            <ParentSummary
                                parents={
                                    parents
                                }
                            />


                            {/* Parent directory tools */}
                            <section className="rounded-xl border border-slate-200 bg-white/80 p-4">
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <h2 className="text-sm font-semibold text-slate-900">
                                            Parent Directory
                                        </h2>

                                        <p className="mt-0.5 text-xs text-slate-500">
                                            Search registered parent accounts.
                                        </p>
                                    </div>

                                    <div className="w-full sm:max-w-xs">
                                        <label
                                            htmlFor="parent-search"
                                            className="sr-only"
                                        >
                                            Search parents
                                        </label>

                                        <input
                                            id="parent-search"
                                            type="search"
                                            value={
                                                search
                                            }
                                            onChange={(
                                                event
                                            ) =>
                                                setSearch(
                                                    event
                                                        .target
                                                        .value
                                                )
                                            }
                                            placeholder="Search name, email or phone"
                                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                                        />
                                    </div>
                                </div>
                            </section>


                            {loading ? (
                                <div className="grid gap-3">
                                    {[1, 2, 3].map(
                                        (
                                            item
                                        ) => (
                                            <div
                                                key={
                                                    item
                                                }
                                                className="h-16 animate-pulse rounded-xl bg-white/80"
                                            />
                                        )
                                    )}
                                </div>
                            ) : (
                                <div
                                    className={
                                        selectedParent
                                            ? "grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]"
                                            : ""
                                    }
                                >
                                    <ParentTable
                                        parents={
                                            filteredParents
                                        }
                                        selectedParentId={
                                            selectedParent
                                                ?.id
                                        }
                                        onViewParent={
                                            handleViewParent
                                        }
                                    />

                                    <ParentWards
                                        parent={
                                            selectedParent
                                        }
                                        relationships={
                                            wards
                                        }
                                        loading={
                                            wardsLoading
                                        }
                                        error={
                                            wardsError
                                        }
                                        onClose={
                                            handleCloseParent
                                        }
                                    />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>
        </AppLayout>
    );
}
