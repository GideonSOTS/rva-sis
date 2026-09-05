/**
 * Teacher Assignment Form
 *
 * Allows an administrator to assign a Teacher to a Class
 * inside a selected Academic Year and Term.
 */

import {
    useMemo,
    useState,
} from "react";


// Displays the Teacher and Class selectors for the selected school period.
export default function TeacherAssignmentForm({
    teachers,
    classes,
    academicYear,
    term,
    onSubmit,
    onCancel,
    submitting,
}) {
    const [
        teacherId,
        setTeacherId,
    ] = useState("");

    const [
        classId,
        setClassId,
    ] = useState("");


    const activeClasses =
        useMemo(
            () =>
                classes.filter(
                    (
                        schoolClass
                    ) =>
                        schoolClass.status ===
                        "ACTIVE"
                ),
            [
                classes,
            ]
        );


    // Submits the selected teacher and class with the page-level period context.
    function handleSubmit(
        event
    ) {
        event.preventDefault();

        if (
            !teacherId ||
            !classId ||
            !academicYear ||
            !term
        ) {
            return;
        }

        onSubmit({
            teacherId:
                Number(
                    teacherId
                ),

            classId:
                Number(
                    classId
                ),

            academicYearId:
                academicYear.id,

            termId:
                term.id,
        });
    }


    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    Assign Teacher
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Assign a teacher to a class for {academicYear?.name} — {term?.name}.
                </p>
            </div>


            <form
                onSubmit={
                    handleSubmit
                }
                className="space-y-5 p-5 sm:p-6"
            >
                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="teacher-assignment-teacher"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Teacher
                        </label>

                        <select
                            id="teacher-assignment-teacher"
                            value={
                                teacherId
                            }
                            onChange={(
                                event
                            ) =>
                                setTeacherId(
                                    event.target.value
                                )
                            }
                            required
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        >
                            <option value="">
                                Select teacher
                            </option>

                            {teachers.map(
                                (
                                    teacher
                                ) => (
                                    <option
                                        key={
                                            teacher.id
                                        }
                                        value={
                                            teacher.id
                                        }
                                    >
                                        {teacher.name} — {teacher.email}
                                    </option>
                                )
                            )}
                        </select>
                    </div>


                    <div>
                        <label
                            htmlFor="teacher-assignment-class"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Class
                        </label>

                        <select
                            id="teacher-assignment-class"
                            value={
                                classId
                            }
                            onChange={(
                                event
                            ) =>
                                setClassId(
                                    event.target.value
                                )
                            }
                            required
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        >
                            <option value="">
                                Select class
                            </option>

                            {activeClasses.map(
                                (
                                    schoolClass
                                ) => (
                                    <option
                                        key={
                                            schoolClass.id
                                        }
                                        value={
                                            schoolClass.id
                                        }
                                    >
                                        {schoolClass.name} — {schoolClass.level}
                                    </option>
                                )
                            )}
                        </select>
                    </div>
                </div>


                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={
                            onCancel
                        }
                        disabled={
                            submitting
                        }
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={
                            submitting
                        }
                        className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-60"
                    >
                        {submitting
                            ? "Assigning..."
                            : "Assign Teacher"}
                    </button>
                </div>
            </form>
        </section>
    );
}
