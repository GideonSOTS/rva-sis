/**
 * Academic Year Summary Component
 *
 * Gives administrators a quick overview of school-session records.
 */


// Displays current, active and archived Academic Year information.
export default function AcademicYearSummary({
    academicYears,
}) {
    const current =
        academicYears.find(
            (year) =>
                year.isCurrent
        );

    const active =
        academicYears.filter(
            (year) =>
                year.status ===
                "ACTIVE"
        ).length;

    const archived =
        academicYears.filter(
            (year) =>
                year.status ===
                "ARCHIVED"
        ).length;

    return (
        <section className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Current Academic Year
                </p>

                <p className="mt-1 text-2xl font-bold text-gray-900">
                    {
                        current?.name ??
                        "Not Set"
                    }
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Active Years
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {active}
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                    Archived Years
                </p>

                <p className="mt-1 text-2xl font-bold">
                    {archived}
                </p>
            </div>
        </section>
    );
}
