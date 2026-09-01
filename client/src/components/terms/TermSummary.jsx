/**
 * Term Summary Component
 *
 * Provides an immediate overview of the Terms configured
 * inside the currently selected Academic Year.
 */


// Displays current Term, configured Terms and archive information.
export default function TermSummary({
    terms,
}) {
    const current =
        terms.find(
            (term) =>
                term.isCurrent
        );

    const active =
        terms.filter(
            (term) =>
                term.status ===
                "ACTIVE"
        ).length;

    const archived =
        terms.filter(
            (term) =>
                term.status ===
                "ARCHIVED"
        ).length;

    return (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-gray-500">
                    Current Term
                </p>

                <p className="mt-1 text-xl font-bold">
                    {
                        current?.name ??
                        "Not Set"
                    }
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-gray-500">
                    Configured
                </p>

                <p className="mt-1 text-xl font-bold">
                    {terms.length} / 3
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-gray-500">
                    Active
                </p>

                <p className="mt-1 text-xl font-bold">
                    {active}
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-gray-500">
                    Archived
                </p>

                <p className="mt-1 text-xl font-bold">
                    {archived}
                </p>
            </div>
        </section>
    );
}
