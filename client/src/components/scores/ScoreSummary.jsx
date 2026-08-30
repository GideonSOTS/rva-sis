/**
 * Score Summary Component
 *
 * This component gives the teacher an immediate overview of the score sheet.
 *
 * It shows:
 * - total students
 * - entered scores
 * - missing scores
 * - unsaved changes
 * - assessment maximum
 */


// Displays high-level progress information for the current score sheet.
export default function ScoreSummary({
    summary,
    assessment,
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
                "Entered",
            value:
                summary.entered,
        },
        {
            label:
                "Remaining",
            value:
                summary.remaining,
        },
        {
            label:
                "Unsaved",
            value:
                summary.unsaved,
        },
        {
            label:
                "Maximum Score",
            value:
                assessment
                    .maxScore,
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
