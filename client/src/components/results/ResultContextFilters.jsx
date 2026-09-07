/**
 * Result Context Filters Component
 *
 * Establishes the reporting context for result preparation. Academic Year
 * and Term remain available to Admins, while Teachers automatically work
 * inside the current Academic Year and current Term selected by the page.
 */

import {
    RESULT_QUARTERS,
} from "../../utils/result.utils.js";

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Displays the role-aware result context selectors.
export default function ResultContextFilters({
    academicYears,
    terms,
    classes,

    academicYearId,
    termId,
    classId,
    quarter,

    onAcademicYearChange,
    onTermChange,
    onClassChange,
    onQuarterChange,

    loading,
    disabled,
}) {
    const {
        user,
    } = useAuth();

    const isAdmin =
        user?.role ===
        "ADMIN";

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
                <h3 className="text-lg font-semibold text-gray-900">
                    Result Context
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    {isAdmin
                        ? "Choose the academic period and reporting checkpoint."
                        : "Choose your class and reporting checkpoint."}
                </p>
            </div>

            <div
                className={
                    isAdmin
                        ? "grid gap-4 md:grid-cols-2 xl:grid-cols-4"
                        : "grid gap-4 md:grid-cols-2"
                }
            >
                {isAdmin && (
                    <>
                        <div>
                            <label
                                htmlFor="resultAcademicYear"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Academic Year
                            </label>

                            <select
                                id="resultAcademicYear"
                                value={
                                    academicYearId
                                }
                                onChange={
                                    onAcademicYearChange
                                }
                                disabled={
                                    loading ||
                                    disabled
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5"
                            >
                                <option value="">
                                    Select academic year
                                </option>

                                {academicYears.map(
                                    (year) => (
                                        <option
                                            key={
                                                year.id
                                            }
                                            value={
                                                year.id
                                            }
                                        >
                                            {
                                                year.name
                                            }

                                            {year.isCurrent
                                                ? " • Current"
                                                : ""}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="resultTerm"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Term
                            </label>

                            <select
                                id="resultTerm"
                                value={
                                    termId
                                }
                                onChange={
                                    onTermChange
                                }
                                disabled={
                                    !academicYearId ||
                                    disabled
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 disabled:bg-gray-100"
                            >
                                <option value="">
                                    Select term
                                </option>

                                {terms.map(
                                    (term) => (
                                        <option
                                            key={
                                                term.id
                                            }
                                            value={
                                                term.id
                                            }
                                        >
                                            {
                                                term.name
                                            }

                                            {term.isCurrent
                                                ? " • Current"
                                                : ""}

                                            {term.status ===
                                            "ARCHIVED"
                                                ? " • Archived"
                                                : ""}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>
                    </>
                )}

                <div>
                    <label
                        htmlFor="resultClass"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Class
                    </label>

                    <select
                        id="resultClass"
                        value={
                            classId
                        }
                        onChange={
                            onClassChange
                        }
                        disabled={
                            !termId ||
                            disabled
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 disabled:bg-gray-100"
                    >
                        <option value="">
                            Select class
                        </option>

                        {classes.map(
                            (classItem) => (
                                <option
                                    key={
                                        classItem.id
                                    }
                                    value={
                                        classItem.id
                                    }
                                >
                                    {
                                        classItem.name
                                    }
                                </option>
                            )
                        )}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="resultQuarter"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Result Checkpoint
                    </label>

                    <select
                        id="resultQuarter"
                        value={
                            quarter
                        }
                        onChange={
                            onQuarterChange
                        }
                        disabled={
                            !classId ||
                            disabled
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 disabled:bg-gray-100"
                    >
                        <option value="">
                            Select quarter
                        </option>

                        {RESULT_QUARTERS.map(
                            (item) => (
                                <option
                                    key={
                                        item.value
                                    }
                                    value={
                                        item.value
                                    }
                                >
                                    {
                                        item.label
                                    }
                                </option>
                            )
                        )}
                    </select>
                </div>
            </div>
        </section>
    );
}
