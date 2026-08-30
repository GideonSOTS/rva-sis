/**
 * Score Entry Toolbar Component
 *
 * This component helps teachers navigate larger class score sheets.
 *
 * Features:
 * - Search by student name.
 * - Search by admission number.
 * - Show all students.
 * - Show only incomplete scores.
 * - Show only unsaved changes.
 */


// Displays the search box and quick score-sheet filters.
export default function ScoreEntryToolbar({
    searchTerm,
    onSearchChange,
    viewFilter,
    onViewFilterChange,
    visibleCount,
    totalCount,
}) {
    const filters = [
        {
            value: "ALL",
            label: "All",
        },
        {
            value:
                "INCOMPLETE",
            label:
                "Incomplete",
        },
        {
            value:
                "CHANGED",
            label:
                "Changed",
        },
    ];

    return (
        <section className="flex flex-col gap-4 border-b border-gray-200 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:max-w-sm">
                <label
                    htmlFor="scoreSearch"
                    className="sr-only"
                >
                    Search students
                </label>

                <input
                    id="scoreSearch"
                    type="search"
                    value={
                        searchTerm
                    }
                    onChange={
                        onSearchChange
                    }
                    placeholder="Search student or admission number..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5"
                />
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {filters.map(
                    (filter) => (
                        <button
                            key={
                                filter.value
                            }
                            type="button"
                            onClick={() =>
                                onViewFilterChange(
                                    filter.value
                                )
                            }
                            className={
                                viewFilter ===
                                filter.value
                                    ? "rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white"
                                    : "rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700"
                            }
                        >
                            {
                                filter.label
                            }
                        </button>
                    )
                )}

                <span className="ml-2 text-sm text-gray-500">
                    {visibleCount} of{" "}
                    {totalCount}
                </span>
            </div>
        </section>
    );
}
