/**
 * Results Utility Module
 *
 * Contains reusable presentation and calculation helpers
 * for the Results frontend.
 *
 * Quarter meaning:
 * FIRST  = 1st Quarter Progress Result
 * SECOND = cumulative Q1 + Q2
 * THIRD  = cumulative Q1 + Q2 + Q3
 * FOURTH = final cumulative term result
 */

export const RESULT_QUARTERS = [
    {
        value: "FIRST",
        label:
            "1st Quarter",
    },

    {
        value: "SECOND",
        label:
            "2nd Quarter",
    },

    {
        value: "THIRD",
        label:
            "3rd Quarter",
    },

    {
        value: "FOURTH",
        label:
            "4th Quarter — Final Term Result",
    },
];


// Builds a student's readable full name.
export function getResultStudentName(
    student
) {
    if (!student) {
        return "Unknown student";
    }

    return [
        student.firstName,
        student.middleName,
        student.lastName,
    ]
        .filter(Boolean)
        .join(" ");
}


// Returns the readable label for one reporting quarter.
export function getQuarterLabel(
    quarter
) {
    return (
        RESULT_QUARTERS.find(
            (item) =>
                item.value ===
                quarter
        )?.label ??
        quarter
    );
}


// Determines the preparation state of one student's result.
export function getResultState(
    result
) {
    if (!result) {
        return "NOT_PREPARED";
    }

    if (
        result.status ===
        "PUBLISHED"
    ) {
        return "PUBLISHED";
    }

    if (!result.isComplete) {
        return "INCOMPLETE";
    }

    return "READY";
}


// Calculates class-wide Result dashboard statistics.
export function getResultSummary(
    rows
) {
    let prepared = 0;
    let complete = 0;
    let incomplete = 0;
    let published = 0;

    for (const row of rows) {
        if (!row.result) {
            continue;
        }

        prepared += 1;

        if (
            row.result.status ===
            "PUBLISHED"
        ) {
            published += 1;
        }

        if (
            row.result.isComplete
        ) {
            complete += 1;
        } else {
            incomplete += 1;
        }
    }

    return {
        total:
            rows.length,

        prepared,

        notPrepared:
            rows.length -
            prepared,

        complete,

        incomplete,

        published,
    };
}


// Formats a percentage safely for display.
export function formatResultPercentage(
    value
) {
    if (
        value === null ||
        value === undefined
    ) {
        return "—";
    }

    return `${Number(
        value
    ).toFixed(2)}%`;
}