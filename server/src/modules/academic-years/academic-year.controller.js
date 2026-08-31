/**
 * Academic Year Controller Module
 *
 * This module handles HTTP requests for Academic Years.
 *
 * Controllers:
 * - validate request data
 * - call the service layer
 * - return HTTP responses
 *
 * School-session business rules remain inside the service module.
 */

import {
    createAcademicYearService,
    getAcademicYearByIdService,
    getAcademicYearsService,
    makeAcademicYearCurrentService,
    updateAcademicYearService,
    updateAcademicYearStatusService,
} from "./academic-year.service.js";

import {
    createAcademicYearSchema,
    getAcademicYearsSchema,
    updateAcademicYearSchema,
    updateAcademicYearStatusSchema,
} from "./academic-year.validation.js";


// Converts and validates a route parameter representing an academic-year ID.
function parseAcademicYearId(
    value
) {
    const id =
        Number(value);

    if (
        !Number.isInteger(id) ||
        id <= 0
    ) {
        return null;
    }

    return id;
}


// Handles GET /api/academic-years and returns available school sessions.
export async function getAcademicYears(
    req,
    res,
    next
) {
    const validation =
        getAcademicYearsSchema
            .safeParse(
                req.query
            );

    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid query parameters.",

                errors:
                    validation.error.flatten(),
            });
    }

    try {
        const academicYears =
            await getAcademicYearsService(
                validation.data
            );

        return res
            .status(200)
            .json({
                academicYears,
            });
    } catch (error) {
        next(error);
    }
}


// Handles GET /api/academic-years/:id and returns one school session.
export async function getAcademicYearById(
    req,
    res,
    next
) {
    const id =
        parseAcademicYearId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid academic year ID.",
            });
    }

    try {
        const academicYear =
            await getAcademicYearByIdService(
                id
            );

        return res
            .status(200)
            .json({
                academicYear,
            });
    } catch (error) {
        next(error);
    }
}


// Handles POST /api/academic-years and creates a new school session.
export async function createAcademicYear(
    req,
    res,
    next
) {
    const validation =
        createAcademicYearSchema
            .safeParse(
                req.body
            );

    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validation.error.flatten(),
            });
    }

    try {
        const academicYear =
            await createAcademicYearService(
                validation.data
            );

        return res
            .status(201)
            .json({
                message:
                    "Academic year created successfully.",

                academicYear,
            });
    } catch (error) {
        next(error);
    }
}


// Handles PATCH /api/academic-years/:id and edits session information.
export async function updateAcademicYear(
    req,
    res,
    next
) {
    const id =
        parseAcademicYearId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid academic year ID.",
            });
    }

    const validation =
        updateAcademicYearSchema
            .safeParse(
                req.body
            );

    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validation.error.flatten(),
            });
    }

    try {
        const academicYear =
            await updateAcademicYearService(
                id,
                validation.data
            );

        return res
            .status(200)
            .json({
                message:
                    "Academic year updated successfully.",

                academicYear,
            });
    } catch (error) {
        next(error);
    }
}


// Handles PATCH /api/academic-years/:id/current and changes the current school session.
export async function makeAcademicYearCurrent(
    req,
    res,
    next
) {
    const id =
        parseAcademicYearId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid academic year ID.",
            });
    }

    try {
        const academicYear =
            await makeAcademicYearCurrentService(
                id
            );

        return res
            .status(200)
            .json({
                message:
                    `${academicYear.name} is now the current academic year.`,

                academicYear,
            });
    } catch (error) {
        next(error);
    }
}


// Handles PATCH /api/academic-years/:id/status and archives or restores a session.
export async function updateAcademicYearStatus(
    req,
    res,
    next
) {
    const id =
        parseAcademicYearId(
            req.params.id
        );

    if (!id) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid academic year ID.",
            });
    }

    const validation =
        updateAcademicYearStatusSchema
            .safeParse(
                req.body
            );

    if (!validation.success) {
        return res
            .status(400)
            .json({
                message:
                    "Validation failed.",

                errors:
                    validation.error.flatten(),
            });
    }

    try {
        const academicYear =
            await updateAcademicYearStatusService(
                id,
                validation.data.status
            );

        return res
            .status(200)
            .json({
                message:
                    validation.data.status ===
                    "ARCHIVED"
                        ? "Academic year archived successfully."
                        : "Academic year restored successfully.",

                academicYear,
            });
    } catch (error) {
        next(error);
    }
}
