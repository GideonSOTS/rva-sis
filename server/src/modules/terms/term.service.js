/**
 * Term Service Module
 *
 * This module contains the main business rules for school Terms.
 *
 * Rules enforced here:
 *
 * 1. A Term must belong to an existing Academic Year.
 * 2. Archived Academic Years cannot receive new Terms.
 * 3. Only First Term, Second Term and Third Term are allowed.
 * 4. The same Term cannot appear twice in one Academic Year.
 * 5. Term dates must fall inside the Academic Year's dates.
 * 6. Terms within the same Academic Year cannot overlap.
 * 7. First, Second and Third Term must follow chronological order.
 * 8. Only a Term belonging to the current Academic Year can be current.
 * 9. Only one Term in the entire SIS can be current.
 * 10. The current Term cannot be archived.
 */

import {
    AppError,
} from "../../utils/AppError.js";

import {
    createTerm,
    findOverlappingTerm,
    findTermById,
    findTermByName,
    findTerms,
    setTermCurrent,
    updateTerm,
    updateTermStatus,
} from "./term.repository.js";

import {
    findAcademicYearById,
} from "../academic-years/academic-year.repository.js";


const TERM_ORDER = {
    "First Term": 1,
    "Second Term": 2,
    "Third Term": 3,
};


// Converts a YYYY-MM-DD string into a predictable UTC database Date.
function toDatabaseDate(
    value
) {
    return new Date(
        `${value}T00:00:00.000Z`
    );
}


// Verifies that a Term's ending date comes after its starting date.
function validateDateRange(
    startDate,
    endDate
) {
    if (
        endDate <=
        startDate
    ) {
        throw new AppError(
            "Term end date must be after the start date.",
            400
        );
    }
}


// Verifies that a Term is completely contained inside its Academic Year.
function validateWithinAcademicYear(
    startDate,
    endDate,
    academicYear
) {
    if (
        startDate <
            academicYear.startDate ||
        endDate >
            academicYear.endDate
    ) {
        throw new AppError(
            "Term dates must fall within the selected academic year.",
            400
        );
    }
}


// Ensures First, Second and Third Term appear in the correct chronological order.
function validateTermChronology(
    name,
    startDate,
    endDate,
    siblingTerms,
    excludeId
) {
    const currentOrder =
        TERM_ORDER[name];

    for (
        const sibling
        of siblingTerms
    ) {
        if (
            sibling.id ===
            excludeId
        ) {
            continue;
        }

        const siblingOrder =
            TERM_ORDER[
                sibling.name
            ];

        if (
            currentOrder <
                siblingOrder &&
            endDate >=
                sibling.startDate
        ) {
            throw new AppError(
                `${name} must finish before ${sibling.name} begins.`,
                400
            );
        }

        if (
            currentOrder >
                siblingOrder &&
            startDate <=
                sibling.endDate
        ) {
            throw new AppError(
                `${name} must begin after ${sibling.name} ends.`,
                400
            );
        }
    }
}


// Creates one Term after validating its Academic Year, dates and sequence.
export async function createTermService(
    data
) {
    const academicYear =
        await findAcademicYearById(
            data.academicYearId
        );

    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    if (
        academicYear.status ===
        "ARCHIVED"
    ) {
        throw new AppError(
            "Cannot create a Term inside an archived Academic Year.",
            409
        );
    }

    const duplicate =
        await findTermByName(
            data.academicYearId,
            data.name
        );

    if (duplicate) {
        throw new AppError(
            `${data.name} already exists in ${academicYear.name}.`,
            409
        );
    }

    const startDate =
        toDatabaseDate(
            data.startDate
        );

    const endDate =
        toDatabaseDate(
            data.endDate
        );

    validateDateRange(
        startDate,
        endDate
    );

    validateWithinAcademicYear(
        startDate,
        endDate,
        academicYear
    );

    const overlapping =
        await findOverlappingTerm({
            academicYearId:
                data.academicYearId,

            startDate,
            endDate,
        });

    if (overlapping) {
        throw new AppError(
            `The selected dates overlap with ${overlapping.name}.`,
            409
        );
    }

    const siblingTerms =
        await findTerms({
            academicYearId:
                data.academicYearId,
        });

    validateTermChronology(
        data.name,
        startDate,
        endDate,
        siblingTerms
    );

    if (
        data.isCurrent &&
        !academicYear.isCurrent
    ) {
        throw new AppError(
            "Only a Term belonging to the current Academic Year can be made current.",
            400
        );
    }

    const term =
        await createTerm({
            academicYearId:
                data.academicYearId,

            name:
                data.name,

            startDate,
            endDate,

            isCurrent:
                false,

            status:
                "ACTIVE",
        });

    if (
        data.isCurrent
    ) {
        return setTermCurrent(
            term.id
        );
    }

    return term;
}


// Returns Terms matching optional API filters.
export async function getTermsService(
    filters
) {
    return findTerms(
        filters
    );
}


// Returns one Term or a clean 404 response when it does not exist.
export async function getTermByIdService(
    id
) {
    const term =
        await findTermById(
            id
        );

    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    return term;
}


// Updates a Term while preserving Academic Year boundaries and term order.
export async function updateTermService(
    id,
    data
) {
    const existing =
        await findTermById(
            id
        );

    if (!existing) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    if (
        data.name &&
        data.name !==
            existing.name
    ) {
        const duplicate =
            await findTermByName(
                existing.academicYearId,
                data.name
            );

        if (duplicate) {
            throw new AppError(
                `${data.name} already exists in this Academic Year.`,
                409
            );
        }
    }

    const name =
        data.name ??
        existing.name;

    const startDate =
        data.startDate
            ? toDatabaseDate(
                  data.startDate
              )
            : existing.startDate;

    const endDate =
        data.endDate
            ? toDatabaseDate(
                  data.endDate
              )
            : existing.endDate;

    validateDateRange(
        startDate,
        endDate
    );

    validateWithinAcademicYear(
        startDate,
        endDate,
        existing.academicYear
    );

    const overlapping =
        await findOverlappingTerm({
            academicYearId:
                existing.academicYearId,

            startDate,
            endDate,

            excludeId:
                id,
        });

    if (overlapping) {
        throw new AppError(
            `The selected dates overlap with ${overlapping.name}.`,
            409
        );
    }

    const siblingTerms =
        await findTerms({
            academicYearId:
                existing.academicYearId,
        });

    validateTermChronology(
        name,
        startDate,
        endDate,
        siblingTerms,
        id
    );

    return updateTerm(
        id,
        {
            name,
            startDate,
            endDate,
        }
    );
}


// Makes one Term current after validating its Academic Year context.
export async function setCurrentTermService(
    id
) {
    const term =
        await findTermById(
            id
        );

    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    if (
        term.status ===
        "ARCHIVED"
    ) {
        throw new AppError(
            "An archived Term cannot be made current.",
            409
        );
    }

    if (
        term.academicYear
            .status ===
        "ARCHIVED"
    ) {
        throw new AppError(
            "A Term inside an archived Academic Year cannot be made current.",
            409
        );
    }

    if (
        !term.academicYear
            .isCurrent
    ) {
        throw new AppError(
            "Only a Term belonging to the current Academic Year can be made current.",
            400
        );
    }

    if (
        term.isCurrent
    ) {
        return term;
    }

    return setTermCurrent(
        id
    );
}


// Archives or restores a Term while protecting the current academic context.
export async function updateTermStatusService(
    id,
    status
) {
    const term =
        await findTermById(
            id
        );

    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    if (
        status ===
            "ARCHIVED" &&
        term.isCurrent
    ) {
        throw new AppError(
            "The current Term cannot be archived. Make another Term current first.",
            400
        );
    }

    if (
        status ===
            "ACTIVE" &&
        term.academicYear
            .status ===
            "ARCHIVED"
    ) {
        throw new AppError(
            "A Term cannot be restored while its Academic Year is archived.",
            400
        );
    }

    return updateTermStatus(
        id,
        status
    );
}
