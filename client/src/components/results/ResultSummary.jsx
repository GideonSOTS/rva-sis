/**
 * Result Summary Component
 *
 * Shows class-wide progress for result preparation.
 *
 * Teachers and administrators can immediately see how many
 * results still require attention.
 */


// Displays result-preparation statistics for the selected class.
export default function ResultSummary({
    summary,
}) {
    const cards = [
        {
            label:
                "Students",

            value:
                summary.total,
        },

        {
            label:
                "Prepared",

            value:
                summary.prepared,
        },

        {
            label:
                "Not Prepared",

            value:
                summary.notPrepared,
        },

        {
            label:
                "Incomplete",

            value:
                summary.incomplete,
        },

        {
            label:
                "Published",

            value:
                summary.published,
        },
    ];

    return (
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {cards.map(
                (card) => (
                    <div
                        key={
                            card.label
                        }
                        className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                    >
                        <p className="text-sm text-gray-500">
                            {
                                card.label
                            }
                        </p>

                        <p className="mt-1 text-2xl font-semibold text-gray-900">
                            {
                                card.value
                            }
                        </p>
                    </div>
                )
            )}
        </section>
    );
}
