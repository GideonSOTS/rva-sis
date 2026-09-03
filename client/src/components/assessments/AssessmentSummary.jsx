/**
 * Assessment Summary Component
 *
 * Displays useful statistics for the currently visible
 * Assessment collection.
 */


// Displays Assessment counts and quarter coverage.
export default function AssessmentSummary({
    assessments,
}) {
    const active =
        assessments.filter(
            (item) =>
                item.status ===
                "ACTIVE"
        ).length;

    const quarterCount =
        new Set(
            assessments
                .map(
                    (item) =>
                        item.quarter
                )
                .filter(Boolean)
        ).size;

    return (
        <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Assessments
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        assessments.length
                    }
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Active
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        active
                    }
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Quarters Represented
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {quarterCount} / 4
                </p>
            </div>
        </section>
    );
}
