/**
 * User Summary
 *
 * Displays system-account statistics for administrators.
 */


// Displays counts for each RVA SIS system role.
export default function UserSummary({
    users,
}) {
    const administrators =
        users.filter(
            (
                user
            ) =>
                user.role ===
                "ADMIN"
        ).length;


    const teachers =
        users.filter(
            (
                user
            ) =>
                user.role ===
                "TEACHER"
        ).length;


    const parents =
        users.filter(
            (
                user
            ) =>
                user.role ===
                "PARENT"
        ).length;


    const cards = [
        {
            label:
                "Total Users",

            value:
                users.length,
        },

        {
            label:
                "Administrators",

            value:
                administrators,
        },

        {
            label:
                "Teachers",

            value:
                teachers,
        },

        {
            label:
                "Parents",

            value:
                parents,
        },
    ];


    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(
                (
                    card
                ) => (
                    <article
                        key={
                            card.label
                        }
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <p className="text-sm font-medium text-slate-500">
                            {
                                card.label
                            }
                        </p>

                        <p className="mt-2 text-2xl font-semibold text-slate-900">
                            {
                                card.value
                            }
                        </p>
                    </article>
                )
            )}
        </section>
    );
}
