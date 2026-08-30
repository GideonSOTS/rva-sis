/**
 * Score Entry Utility Module
 *
 * This module contains reusable helper functions for the Score Entry feature.
 *
 * Key concepts:
 * - A score row can be Missing, New, Saved, or Changed.
 * - Student names are formatted consistently in one place.
 * - Summary calculations stay outside React components.
 * - Utility functions contain no API calls and no React state.
 */


export const SCORE_ROW_STATUS = {
    MISSING: "MISSING",
    NEW: "NEW",
    SAVED: "SAVED",
    CHANGED: "CHANGED",
};


// Builds a readable full name from the student's stored name fields.
export function getStudentName(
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


// Determines the current state of one score row.
export function getScoreRowStatus(
    row
) {
    if (row.score === "") {
        return SCORE_ROW_STATUS.MISSING;
    }

    if (!row.studentScoreId) {
        return SCORE_ROW_STATUS.NEW;
    }

    if (
        Number(row.score) !==
        Number(row.originalScore)
    ) {
        return SCORE_ROW_STATUS.CHANGED;
    }

    return SCORE_ROW_STATUS.SAVED;
}


// Determines whether a row contains a score change that still needs saving.
export function hasUnsavedScoreChange(
    row
) {
    const status =
        getScoreRowStatus(row);

    return (
        status ===
            SCORE_ROW_STATUS.NEW ||
        status ===
            SCORE_ROW_STATUS.CHANGED
    );
}


// Removes duplicate objects from a list using their database ID.
export function uniqueById(
    items
) {
    const map =
        new Map();

    for (const item of items) {
        if (
            item &&
            item.id !== undefined
        ) {
            map.set(
                item.id,
                item
            );
        }
    }

    return Array.from(
        map.values()
    );
}


// Calculates useful progress figures for the current score sheet.
export function getScoreSummary(
    rows
) {
    let entered = 0;
    let remaining = 0;
    let unsaved = 0;

    for (const row of rows) {
        if (row.score === "") {
            remaining += 1;
        } else {
            entered += 1;
        }

        if (
            hasUnsavedScoreChange(
                row
            )
        ) {
            unsaved += 1;
        }
    }

    return {
        total: rows.length,
        entered,
        remaining,
        unsaved,
    };
}


// Converts assessment enum values into readable labels for the interface.
export function formatAssessmentType(
    type
) {
    const labels = {
        TEST: "Test",
        ASSIGNMENT:
            "Assignment",
        CONTINUOUS_ASSESSMENT:
            "Continuous Assessment",
        EXAM: "Examination",
    };

    return (
        labels[type] ??
        type ??
        "Assessment"
    );
}
