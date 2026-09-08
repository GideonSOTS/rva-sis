/**
 * School Calendar Page
 *
 * Allows Administrators to configure exceptions to the normal school week.
 *
 * Monday-Friday are open automatically.
 * Saturday-Sunday are closed automatically.
 *
 * Only exceptional dates need to be saved.
 */

import {
    useEffect,
    useState,
} from "react";

import AppLayout from
    "../../components/layout/AppLayout.jsx";

import {
    createSchoolCalendarDay,
    deleteSchoolCalendarDay,
    getSchoolCalendarDays,
    updateSchoolCalendarDay,
} from "../../api/schoolCalendar.api.js";


const emptyForm = {
    date: "",
    isSchoolDay: false,
    title: "",
    notes: "",
};


// Converts a stored DateTime into YYYY-MM-DD.
function formatDateInput(
    value
) {
    if (
        !value
    ) {
        return "";
    }

    return new Date(
        value
    ).toISOString().slice(
        0,
        10
    );
}


// Formats a date for the Admin table.
function formatDisplayDate(
    value
) {
    if (
        !value
    ) {
        return "—";
    }

    return new Date(
        value
    ).toLocaleDateString(
        [],
        {
            weekday:
                "short",

            day:
                "numeric",

            month:
                "short",

            year:
                "numeric",

            timeZone:
                "UTC",
        }
    );
}


// Displays the Admin School Calendar manager.
export default function SchoolCalendar() {
    const [
        days,
        setDays,
    ] = useState([]);

    const [
        form,
        setForm,
    ] = useState(
        emptyForm
    );

    const [
        editingId,
        setEditingId,
    ] = useState(null);

    const [
        loading,
        setLoading,
    ] = useState(true);

    const [
        saving,
        setSaving,
    ] = useState(false);

    const [
        error,
        setError,
    ] = useState("");

    const [
        success,
        setSuccess,
    ] = useState("");


    // Reloads all School Calendar exceptions.
    async function loadDays() {
        const response =
            await getSchoolCalendarDays();

        setDays(
            response.days ??
            []
        );
    }


    useEffect(() => {
        let cancelled =
            false;

        // Loads the initial calendar list.
        async function loadInitialDays() {
            try {
                const response =
                    await getSchoolCalendarDays();

                if (
                    cancelled
                ) {
                    return;
                }

                setDays(
                    response.days ??
                    []
                );
            } catch (
                loadError
            ) {
                if (
                    !cancelled
                ) {
                    setError(
                        loadError.message ||
                        "Unable to load the School Calendar."
                    );
                }
            } finally {
                if (
                    !cancelled
                ) {
                    setLoading(
                        false
                    );
                }
            }
        }

        loadInitialDays();

        return () => {
            cancelled =
                true;
        };
    }, []);


    // Updates a normal text/date form field.
    function handleChange(
        event
    ) {
        const {
            name,
            value,
        } =
            event.target;

        setForm(
            (
                current
            ) => ({
                ...current,

                [name]:
                    value,
            })
        );
    }


    // Updates whether this override means school is open or closed.
    function handleSchoolDayChange(
        event
    ) {
        setForm(
            (
                current
            ) => ({
                ...current,

                isSchoolDay:
                    event.target.value ===
                    "OPEN",
            })
        );
    }


    // Returns the form to creation mode.
    function resetForm() {
        setEditingId(
            null
        );

        setForm(
            emptyForm
        );
    }


    // Loads one existing exception into the form.
    function handleEdit(
        day
    ) {
        setEditingId(
            day.id
        );

        setForm({
            date:
                formatDateInput(
                    day.date
                ),

            isSchoolDay:
                day.isSchoolDay,

            title:
                day.title ??
                "",

            notes:
                day.notes ??
                "",
        });

        setError("");
        setSuccess("");
    }


    // Creates or updates one School Calendar exception.
    async function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !form.date
        ) {
            setError(
                "Choose a calendar date."
            );

            return;
        }

        try {
            setSaving(
                true
            );

            setError("");
            setSuccess("");

            const payload = {
                date:
                    form.date,

                isSchoolDay:
                    form.isSchoolDay,

                title:
                    form.title.trim() ||
                    null,

                notes:
                    form.notes.trim() ||
                    null,
            };

            const response =
                editingId
                    ? await updateSchoolCalendarDay(
                        editingId,
                        payload
                    )
                    : await createSchoolCalendarDay(
                        payload
                    );

            setSuccess(
                response.message ||
                "School Calendar saved successfully."
            );

            resetForm();

            await loadDays();
        } catch (
            saveError
        ) {
            setError(
                saveError.message ||
                "Unable to save the School Calendar override."
            );
        } finally {
            setSaving(
                false
            );
        }
    }


    // Deletes one School Calendar exception.
    async function handleDelete(
        day
    ) {
        const confirmed =
            window.confirm(
                `Remove the override for ${formatDisplayDate(day.date)}?`
            );

        if (
            !confirmed
        ) {
            return;
        }

        try {
            setError("");
            setSuccess("");

            const response =
                await deleteSchoolCalendarDay(
                    day.id
                );

            if (
                editingId ===
                day.id
            ) {
                resetForm();
            }

            setSuccess(
                response.message ||
                "School Calendar override removed."
            );

            await loadDays();
        } catch (
            deleteError
        ) {
            setError(
                deleteError.message ||
                "Unable to remove the School Calendar override."
            );
        }
    }


    return (
        <AppLayout>
            <main className="min-h-screen bg-slate-100/80 p-4 sm:p-6">
                <div className="mx-auto max-w-7xl space-y-6">

                    <header>
                        <p className="text-sm font-medium text-slate-500">
                            School Setup
                        </p>

                        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
                            School Calendar
                        </h1>

                        <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">
                            Monday to Friday are automatically treated as school days. Saturday and Sunday are automatically closed. Add only exceptional dates.
                        </p>
                    </header>


                    {error && (
                        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {error}
                        </div>
                    )}


                    {success && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                            {success}
                        </div>
                    )}


                    <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">

                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                            <h2 className="font-semibold text-slate-900">
                                {editingId
                                    ? "Edit Calendar Override"
                                    : "Add Calendar Override"}
                            </h2>

                            <form
                                onSubmit={
                                    handleSubmit
                                }
                                className="mt-5 space-y-4"
                            >
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Date
                                    </label>

                                    <input
                                        name="date"
                                        type="date"
                                        required
                                        value={
                                            form.date
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                                    />
                                </div>


                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Day Status
                                    </label>

                                    <select
                                        value={
                                            form.isSchoolDay
                                                ? "OPEN"
                                                : "CLOSED"
                                        }
                                        onChange={
                                            handleSchoolDayChange
                                        }
                                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                                    >
                                        <option value="CLOSED">
                                            School Closed
                                        </option>

                                        <option value="OPEN">
                                            School Open
                                        </option>
                                    </select>
                                </div>


                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Title
                                    </label>

                                    <input
                                        name="title"
                                        maxLength={120}
                                        placeholder={
                                            form.isSchoolDay
                                                ? "Special Examination Day"
                                                : "Public Holiday"
                                        }
                                        value={
                                            form.title
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                                    />
                                </div>


                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Notes
                                    </label>

                                    <textarea
                                        name="notes"
                                        rows={4}
                                        maxLength={500}
                                        value={
                                            form.notes
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        className="w-full resize-none rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                                    />
                                </div>


                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        disabled={
                                            saving
                                        }
                                        className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
                                    >
                                        {saving
                                            ? "Saving..."
                                            : editingId
                                                ? "Update Override"
                                                : "Save Override"}
                                    </button>

                                    {editingId && (
                                        <button
                                            type="button"
                                            onClick={
                                                resetForm
                                            }
                                            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </section>


                        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                            <div className="border-b border-slate-100 px-5 py-4">
                                <h2 className="font-semibold text-slate-900">
                                    Calendar Overrides
                                </h2>
                            </div>


                            {loading ? (
                                <div className="p-8 text-sm text-slate-500">
                                    Loading School Calendar...
                                </div>
                            ) : days.length === 0 ? (
                                <div className="p-10 text-center text-sm text-slate-500">
                                    No calendar exceptions have been configured.
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-slate-200">

                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="px-5 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                                    Date
                                                </th>

                                                <th className="px-5 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                                    Status
                                                </th>

                                                <th className="px-5 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                                    Description
                                                </th>

                                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>


                                        <tbody className="divide-y divide-slate-100">
                                            {days.map(
                                                (
                                                    day
                                                ) => (
                                                    <tr key={day.id}>
                                                        <td className="px-5 py-4 text-sm font-medium">
                                                            {formatDisplayDate(
                                                                day.date
                                                            )}
                                                        </td>

                                                        <td className="px-5 py-4">
                                                            <span
                                                                className={[
                                                                    "rounded-full px-2.5 py-1 text-xs font-semibold",
                                                                    day.isSchoolDay
                                                                        ? "bg-emerald-100 text-emerald-700"
                                                                        : "bg-red-100 text-red-700",
                                                                ].join(" ")}
                                                            >
                                                                {day.isSchoolDay
                                                                    ? "School Open"
                                                                    : "School Closed"}
                                                            </span>
                                                        </td>

                                                        <td className="px-5 py-4">
                                                            <p className="text-sm font-medium text-slate-800">
                                                                {day.title ||
                                                                    "—"}
                                                            </p>

                                                            {day.notes && (
                                                                <p className="mt-1 text-xs text-slate-500">
                                                                    {day.notes}
                                                                </p>
                                                            )}
                                                        </td>

                                                        <td className="px-5 py-4">
                                                            <div className="flex justify-end gap-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleEdit(
                                                                            day
                                                                        )
                                                                    }
                                                                    className="rounded-lg border px-3 py-2 text-xs"
                                                                >
                                                                    Edit
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            day
                                                                        )
                                                                    }
                                                                    className="rounded-lg border border-red-200 px-3 py-2 text-xs text-red-600"
                                                                >
                                                                    Remove
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
