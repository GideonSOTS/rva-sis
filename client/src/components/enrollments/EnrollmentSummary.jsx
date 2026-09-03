/**
 * Enrollment Summary Component
 *
 * Provides quick statistics for Enrollment records
 * in the selected academic context.
 */


// Displays Enrollment totals grouped by status.
export default function EnrollmentSummary({
    enrollments,
}) {
    const active =
        enrollments.filter(
            (item) =>
                item.status ===
                "ACTIVE"
        ).length;

    const completed =
        enrollments.filter(
            (item) =>
                item.status ===
                "COMPLETED"
        ).length;

    const withdrawn =
        enrollments.filter(
            (item) =>
                item.status ===
                "WITHDRAWN"
        ).length;

    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Total Enrollment
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        enrollments.length
                    }
                </p>
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Active
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        active
                    }
                </p>
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Completed
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        completed
                    }
                </p>
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Withdrawn
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        withdrawn
                    }
                </p>
            </div>
        </section>
    );
}
