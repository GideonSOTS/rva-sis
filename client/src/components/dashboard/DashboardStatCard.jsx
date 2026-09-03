/**
 * Dashboard Stat Card
 *
 * Displays one compact school statistic.
 *
 * The design is intentionally lightweight so important numbers
 * remain easy to scan without making the Dashboard visually heavy.
 */


// Displays one compact Dashboard statistic.
export default function DashboardStatCard({
    label,
    value,
    loading = false,
}) {
    return (
        <article className="rounded-xl border border-slate-200 bg-white/80 p-4">
            <p className="text-xs font-medium text-slate-500">
                {label}
            </p>

            {loading ? (
                <div className="mt-2 h-7 w-14 animate-pulse rounded bg-slate-200" />
            ) : (
                <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                    {value}
                </p>
            )}
        </article>
    );
}
