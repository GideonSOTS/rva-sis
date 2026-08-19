import {
    createAcademicYearService,
    getAcademicYearsService,
    getAcademicYearByIdService,
    updateAcademicYearService,
    setCurrentAcademicYearService
} from "./academic-year.service.js";

import {
    createAcademicYearSchema,
    getAcademicYearsSchema,
    updateAcademicYearSchema
} from "./academic-year.validation.js";

export async function createAcademicYear(
    req,
    res,
    next
) {
    const validationResult =
        createAcademicYearSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const academicYear =
            await createAcademicYearService(
                validationResult.data
            );

        return res.status(201).json({
            message: "Academic year created successfully.",
            academicYear,
        });
    } catch (error) {
        next(error);
    }
}

export async function getAcademicYears(
    req,
    res,
    next
) {
    const validationResult =
        getAcademicYearsSchema.safeParse(
            req.query
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid query parameters.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const academicYears =
            await getAcademicYearsService(
                validationResult.data.status
            );

        return res.status(200).json({
            academicYears,
        });
    } catch (error) {
        next(error);
    }
}

export async function getAcademicYearById(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid academic year ID.",
        });
    }

    try {
        const academicYear =
            await getAcademicYearByIdService(id);

        return res.status(200).json({
            academicYear,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateAcademicYear(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid academic year ID.",
        });
    }

    const validationResult =
        updateAcademicYearSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const academicYear =
            await updateAcademicYearService(
                id,
                validationResult.data
            );

        return res.status(200).json({
            message: "Academic year updated successfully.",
            academicYear,
        });
    } catch (error) {
        next(error);
    }
}

export async function setCurrentAcademicYear(
    req,
    res,
    next
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid academic year ID.",
        });
    }

    try {
        const academicYear =
            await setCurrentAcademicYearService(id);

        return res.status(200).json({
            message: "Academic year set as current.",
            academicYear,
        });
    } catch (error) {
        next(error);
    }
}
