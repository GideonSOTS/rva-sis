/**
 * Dashboard Stat Card Component
 *
 * Displays one important school metric on the Dashboard.
 *
 * The component is deliberately presentation-only so Dashboard.jsx
 * remains responsible for retrieving and interpreting API data.
 */


// Displays one Dashboard statistic with supporting context.
export default function DashboardStatCard({
    label,
    value,
    description,
    loading = false,
}) {
    return (
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
                {label}
            </p>

            <div className="mt-2">
                {loading ? (
                    <div className="h-9 w-16 animate-pulse rounded bg-gray-200" />
                ) : (
                    <p className="text-3xl font-bold text-gray-900">
                        {value}
                    </p>
                )}
            </div>

            <p className="mt-2 text-xs text-gray-500">
                {description}
            </p>
        </article>
    );
}
