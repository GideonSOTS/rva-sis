import {
    createAttendanceService,
    createBulkAttendanceService,
    getAttendanceByIdService,
    updateAttendanceService,
} from "./attendance.service.js";

import {
    createAttendanceSchema,
    createBulkAttendanceSchema,
    updateAttendanceSchema,
} from "./attendance.validation.js";

export async function createAttendance(req, res, next) {
    const validationResult =
        createAttendanceSchema.safeParse(req.body);

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const attendance =
            await createAttendanceService(
                validationResult.data
            );

        return res.status(201).json({
            message: "Attendance recorded successfully.",
            attendance,
        });
    } catch (error) {
        next(error);
    }
}

export async function createBulkAttendance(
    req,
    res,
    next
) {
    const validationResult =
        createBulkAttendanceSchema.safeParse(
            req.body
        );

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors:
                validationResult.error.flatten(),
        });
    }

    try {
        const result =
            await createBulkAttendanceService(
                validationResult.data
            );

        return res.status(201).json({
            message:
                "Attendance recorded successfully.",
            ...result,
        });
    } catch (error) {
        next(error);
    }
}

export async function getAttendanceById(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid attendance ID.",
        });
    }

    try {
        const attendance =
            await getAttendanceByIdService(id);

        return res.status(200).json({
            attendance,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateAttendance(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid attendance ID.",
        });
    }

    const validationResult =
        updateAttendanceSchema.safeParse(req.body);

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const attendance =
            await updateAttendanceService(
                id,
                validationResult.data
            );

        return res.status(200).json({
            message: "Attendance updated successfully.",
            attendance,
        });
    } catch (error) {
        next(error);
    }
}
