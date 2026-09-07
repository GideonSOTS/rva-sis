/**
 * Score Context Filters Component
 *
 * Establishes the score-entry context while keeping Academic Year and Term
 * administrative controls hidden from Teachers. Teachers still use the
 * current Academic Year and current Term internally through the parent page.
 */

import {
    useAuth,
} from "../../hooks/useAuth.js";


// Displays the cascading selectors used to locate a score sheet.
export default function ScoreContextFilters({
    academicYears,
    terms,
    classes,
    subjects,
    assessments,

    academicYearId,
    termId,
    classId,
    subjectId,
    assessmentId,

    onAcademicYearChange,
    onTermChange,
    onClassChange,
    onSubjectChange,
    onAssessmentChange,

    loadingContext,
    loadingTerms,
    loadingSubjects,
    loadingAssessments,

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
                    Score Context
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    {isAdmin
                        ? "Select the academic period and assessment you want to score."
                        : "Select the class, subject and assessment you want to score."}
                </p>
            </div>

            <div
                className={
                    isAdmin
                        ? "grid gap-4 md:grid-cols-2 xl:grid-cols-5"
                        : "grid gap-4 md:grid-cols-3"
                }
            >
                {isAdmin && (
                    <>
                        <div>
                            <label
                                htmlFor="scoreAcademicYear"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Academic Year
                            </label>

                            <select
                                id="scoreAcademicYear"
                                value={
                                    academicYearId
                                }
                                onChange={
                                    onAcademicYearChange
                                }
                                disabled={
                                    loadingContext ||
                                    disabled
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5"
                            >
                                <option value="">
                                    Select year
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
                                            {year.name}

                                            {year.isCurrent
                                                ? " • Current"
                                                : ""}

                                            {year.status ===
                                            "ARCHIVED"
                                                ? " • Archived"
                                                : ""}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="scoreTerm"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Term
                            </label>

                            <select
                                id="scoreTerm"
                                value={
                                    termId
                                }
                                onChange={
                                    onTermChange
                                }
                                disabled={
                                    !academicYearId ||
                                    loadingTerms ||
                                    disabled
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 disabled:bg-gray-100"
                            >
                                <option value="">
                                    {loadingTerms
                                        ? "Loading terms..."
                                        : "Select term"}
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
                                            {term.name}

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
                        htmlFor="scoreClass"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Class
                    </label>

                    <select
                        id="scoreClass"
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
                        htmlFor="scoreSubject"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Subject
                    </label>

                    <select
                        id="scoreSubject"
                        value={
                            subjectId
                        }
                        onChange={
                            onSubjectChange
                        }
                        disabled={
                            !classId ||
                            loadingSubjects ||
                            disabled
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 disabled:bg-gray-100"
                    >
                        <option value="">
                            {loadingSubjects
                                ? "Loading subjects..."
                                : "Select subject"}
                        </option>

                        {subjects.map(
                            (subject) => (
                                <option
                                    key={
                                        subject.id
                                    }
                                    value={
                                        subject.id
                                    }
                                >
                                    {
                                        subject.name
                                    }
                                </option>
                            )
                        )}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="scoreAssessment"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Assessment
                    </label>

                    <select
                        id="scoreAssessment"
                        value={
                            assessmentId
                        }
                        onChange={
                            onAssessmentChange
                        }
                        disabled={
                            !subjectId ||
                            loadingAssessments ||
                            disabled
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 disabled:bg-gray-100"
                    >
                        <option value="">
                            {loadingAssessments
                                ? "Loading assessments..."
                                : assessments.length ===
                                  0 &&
                                  subjectId
                                ? "No assessment available"
                                : "Select assessment"}
                        </option>

                        {assessments.map(
                            (assessment) => (
                                <option
                                    key={
                                        assessment.id
                                    }
                                    value={
                                        assessment.id
                                    }
                                >
                                    {
                                        assessment.name
                                    }

                                    {" • "}

                                    {
                                        assessment.maxScore
                                    }{" "}
                                    marks
                                </option>
                            )
                        )}
                    </select>
                </div>
            </div>
        </section>
    );
}
