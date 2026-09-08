/**
 * Attendance Controller
 *
 * Handles HTTP requests for today's Attendance workflow and returns the
 * current School Calendar state together with Attendance information.
 */

import {
    getMyChildrenAttendanceService,
    getTodayAttendanceService,
    recordArrivalService,
    recordDepartureService,
    recordInClassService,
} from "./attendance.service.js";

import {
    attendanceRosterQuerySchema,
} from "./attendance.validation.js";


// Parses a positive Enrollment ID.
function parseEnrollmentId(
    value
) {
    const enrollmentId =
        Number(
            value
        );

    if (
        !Number.isInteger(
            enrollmentId
        ) ||
        enrollmentId <= 0
    ) {
        return null;
    }

    return enrollmentId;
}


// Returns today's Attendance roster.
export async function getTodayAttendance(
    req,
    res,
    next
) {
    const validationResult =
        attendanceRosterQuerySchema.safeParse(
            req.query
        );

    if (
        !validationResult.success
    ) {
        return res.status(
            400
        ).json({
            message:
                "Validation failed.",

            errors:
                validationResult.error.flatten(),
        });
    }

    try {
        const result =
            await getTodayAttendanceService({
                user:
                    req.user,

                classId:
                    validationResult.data.classId,
            });

        return res.status(
            200
        ).json(
            result
        );
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Records ARRIVED.
export async function recordArrival(
    req,
    res,
    next
) {
    const enrollmentId =
        parseEnrollmentId(
            req.params.enrollmentId
        );

    if (
        !enrollmentId
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid Enrollment ID.",
        });
    }

    try {
        const attendance =
            await recordArrivalService({
                user:
                    req.user,

                enrollmentId,
            });

        return res.status(
            200
        ).json({
            message:
                "Student arrival recorded successfully.",

            attendance,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Records IN CLASS.
export async function recordInClass(
    req,
    res,
    next
) {
    const enrollmentId =
        parseEnrollmentId(
            req.params.enrollmentId
        );

    if (
        !enrollmentId
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid Enrollment ID.",
        });
    }

    try {
        const attendance =
            await recordInClassService({
                user:
                    req.user,

                enrollmentId,
            });

        return res.status(
            200
        ).json({
            message:
                "Student marked In Class successfully.",

            attendance,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Records LEFT.
export async function recordDeparture(
    req,
    res,
    next
) {
    const enrollmentId =
        parseEnrollmentId(
            req.params.enrollmentId
        );

    if (
        !enrollmentId
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid Enrollment ID.",
        });
    }

    try {
        const attendance =
            await recordDepartureService({
                user:
                    req.user,

                enrollmentId,
            });

        return res.status(
            200
        ).json({
            message:
                "Student departure recorded successfully.",

            attendance,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Returns today's School Calendar and Attendance state for a Parent.
export async function getMyChildrenAttendance(
    req,
    res,
    next
) {
    try {
        const result =
            await getMyChildrenAttendanceService(
                req.user.id
            );

        return res.status(
            200
        ).json(
            result
        );
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
