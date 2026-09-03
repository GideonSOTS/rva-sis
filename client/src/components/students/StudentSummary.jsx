/**
 * Student Summary Component
 *
 * Displays basic statistics for the currently loaded Student page.
 * The total count comes from backend pagination so it represents
 * the complete filtered result, not only the visible page.
 */


// Displays Student totals and current page information.
export default function StudentSummary({
    pagination,
    students,
}) {
    const male =
        students.filter(
            (student) =>
                student.gender ===
                "MALE"
        ).length;

    const female =
        students.filter(
            (student) =>
                student.gender ===
                "FEMALE"
        ).length;

    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Total Students
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        pagination.total
                    }
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    On This Page
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        students.length
                    }
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Male on Page
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        male
                    }
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Female on Page
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {
                        female
                    }
                </p>
            </div>
        </section>
    );
}
