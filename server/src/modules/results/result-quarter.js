/**
 * Result Quarter Utility
 *
 * Results are cumulative within a term.
 *
 * FIRST:
 * FIRST
 *
 * SECOND:
 * FIRST + SECOND
 *
 * THIRD:
 * FIRST + SECOND + THIRD
 *
 * FOURTH:
 * FIRST + SECOND + THIRD + FOURTH
 *
 * FOURTH therefore represents the final complete term result.
 */

const quarterSequence = [
    "FIRST",
    "SECOND",
    "THIRD",
    "FOURTH",
];


// Returns every assessment quarter that contributes to a requested result.
export function getIncludedQuarters(
    quarter
) {
    const index =
        quarterSequence.indexOf(
            quarter
        );

    if (index === -1) {
        return [];
    }

    return quarterSequence.slice(
        0,
        index + 1
    );
}


// Returns the quarter that must be published immediately before another quarter.
export function getPreviousQuarter(
    quarter
) {
    const index =
        quarterSequence.indexOf(
            quarter
        );

    if (index <= 0) {
        return null;
    }

    return quarterSequence[
        index - 1
    ];
}


// Returns a human-readable result checkpoint name.
export function getQuarterLabel(
    quarter
) {
    const labels = {
        FIRST:
            "1st Quarter",

        SECOND:
            "2nd Quarter",

        THIRD:
            "3rd Quarter",

        FOURTH:
            "4th Quarter — Final Term Result",
    };

    return (
        labels[quarter] ??
        quarter
    );
}