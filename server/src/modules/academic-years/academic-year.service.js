/**
 * Academic Year Service Module
 *
 * This module contains the business rules for school sessions.
 *
 * Important rules:
 *
 * 1. The ending date must come after the starting date.
 * 2. Two academic years should not overlap.
 * 3. Academic-year names must remain unique.
 * 4. Only one academic year may be current at a time.
 * 5. Making a year current automatically makes it ACTIVE.
 * 6. The current academic year cannot be archived accidentally.
 *
 * These rules protect every downstream module because Terms,
 * Enrollments, Scores and Results depend on Academic Years.
 */

import {
    AppError,
} from "../../utils/AppError.js";

import {
    createAcademicYear,
    findAcademicYearById,
    findAcademicYearByName,
    findAcademicYears,
    findOverlappingAcademicYear,
    makeAcademicYearCurrent,
    updateAcademicYear,
    updateAcademicYearStatus,
} from "./academic-year.repository.js";


// Converts a YYYY-MM-DD value into a predictable UTC database date.
function toDatabaseDate(
    value
) {
    return new Date(
        `${value}T00:00:00.000Z`
    );
}


// Checks that an academic-year date range is logically valid.
function validateDateRange(
    startDate,
    endDate
) {
    if (
        endDate <=
        startDate
    ) {
        throw new AppError(
            "Academic year end date must be after the start date.",
            400
        );
    }
}


// Creates a new academic year after checking names, dates and overlap.
export async function createAcademicYearService(
    data
) {
    const existingName =
        await findAcademicYearByName(
            data.name
        );

    if (existingName) {
        throw new AppError(
            "An academic year with this name already exists.",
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

    const overlappingYear =
        await findOverlappingAcademicYear({
            startDate,
            endDate,
        });

    if (overlappingYear) {
        throw new AppError(
            `The selected dates overlap with ${overlappingYear.name}.`,
            409
        );
    }

    const academicYear =
        await createAcademicYear({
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
        return makeAcademicYearCurrent(
            academicYear.id
        );
    }

    return academicYear;
}


// Returns all academic years matching optional API filters.
export async function getAcademicYearsService(
    filters
) {
    return findAcademicYears(
        filters
    );
}


// Returns one academic year and its terms.
export async function getAcademicYearByIdService(
    id
) {
    const academicYear =
        await findAcademicYearById(
            id
        );

    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    return academicYear;
}


// Updates an academic year while preserving date and name integrity.
export async function updateAcademicYearService(
    id,
    data
) {
    const existing =
        await findAcademicYearById(
            id
        );

    if (!existing) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    if (
        data.name &&
        data.name !==
            existing.name
    ) {
        const duplicate =
            await findAcademicYearByName(
                data.name
            );

        if (duplicate) {
            throw new AppError(
                "An academic year with this name already exists.",
                409
            );
        }
    }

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

    const overlappingYear =
        await findOverlappingAcademicYear({
            startDate,
            endDate,

            excludeId:
                id,
        });

    if (overlappingYear) {
        throw new AppError(
            `The selected dates overlap with ${overlappingYear.name}.`,
            409
        );
    }

    return updateAcademicYear(
        id,
        {
            ...(data.name
                ? {
                      name:
                          data.name,
                  }
                : {}),

            startDate,
            endDate,
        }
    );
}


// Makes one academic year the school's current operating session.
export async function makeAcademicYearCurrentService(
    id
) {
    const academicYear =
        await findAcademicYearById(
            id
        );

    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    if (
        academicYear.isCurrent
    ) {
        return academicYear;
    }

    return makeAcademicYearCurrent(
        id
    );
}


// Archives or restores an academic year while protecting the current year.
export async function updateAcademicYearStatusService(
    id,
    status
) {
    const academicYear =
        await findAcademicYearById(
            id
        );

    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    if (
        status ===
            "ARCHIVED" &&
        academicYear.isCurrent
    ) {
        throw new AppError(
            "The current academic year cannot be archived. Make another year current first.",
            400
        );
    }

    return updateAcademicYearStatus(
        id,
        status
    );
}
