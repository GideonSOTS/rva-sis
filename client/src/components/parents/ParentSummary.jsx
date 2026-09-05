/**
 * Parent Summary
 *
 * Displays compact statistics for the Parent management page.
 */

 
// Displays high-level Parent account statistics.
export default function ParentSummary({
    parents = [],
}) {
    const totalParents =
        parents.length;

    const withPhone =
        parents.filter(
            (parent) =>
                Boolean(
                    parent
                        .parentProfile
                        ?.phone
                )
        ).length;

    const withoutProfile =
        parents.filter(
            (parent) =>
                !parent.parentProfile
        ).length;


    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <p className="text-xs font-medium text-slate-500">
                    Registered Parents
                </p>

                <p className="mt-1 text-2xl font-semibold text-slate-900">
                    {
                        totalParents
                    }
                </p>
            </article>


            <article className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <p className="text-xs font-medium text-slate-500">
                    With Phone Number
                </p>

                <p className="mt-1 text-2xl font-semibold text-slate-900">
                    {
                        withPhone
                    }
                </p>
            </article>


            <article className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <p className="text-xs font-medium text-slate-500">
                    Profile Incomplete
                </p>

                <p className="mt-1 text-2xl font-semibold text-slate-900">
                    {
                        withoutProfile
                    }
                </p>
            </article>
        </div>
    );
}
