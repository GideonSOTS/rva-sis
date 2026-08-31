/**
 * Score Context Filters Component
 *
 * This component establishes the academic context for score entry.
 *
 * Academic Year, Term, Class and Subject come from their own
 * authoritative API resources.
 *
 * Only the final Assessment selector depends on existing assessments.
 *
 * This prevents terms/classes from disappearing simply because
 * an assessment has not been created for them yet.
 */


// Displays the cascading academic selectors used to locate a score sheet.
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
    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
                <h3 className="text-lg font-semibold text-gray-900">
                    Score Context
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Select the academic period and assessment you want to score.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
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
