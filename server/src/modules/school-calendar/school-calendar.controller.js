/**
 * School Calendar Controller
 *
 * Handles Administrator HTTP requests for School Calendar exceptions.
 */

import {
    createSchoolCalendarDayService,
    deleteSchoolCalendarDayService,
    getSchoolCalendarDaysService,
    updateSchoolCalendarDayService,
} from "./school-calendar.service.js";

import {
    createSchoolCalendarDaySchema,
    updateSchoolCalendarDaySchema,
} from "./school-calendar.validation.js";


// Parses one positive School Calendar ID.
function parseCalendarId(
    value
) {
    const id =
        Number(
            value
        );

    if (
        !Number.isInteger(
            id
        ) ||
        id <= 0
    ) {
        return null;
    }

    return id;
}


// Returns all configured School Calendar exceptions.
export async function getSchoolCalendarDays(
    req,
    res,
    next
) {
    try {
        const days =
            await getSchoolCalendarDaysService();

        return res.status(
            200
        ).json({
            days,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Creates one School Calendar exception.
export async function createSchoolCalendarDay(
    req,
    res,
    next
) {
    const validationResult =
        createSchoolCalendarDaySchema.safeParse(
            req.body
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
        const day =
            await createSchoolCalendarDayService(
                validationResult.data
            );

        return res.status(
            201
        ).json({
            message:
                "School Calendar override created successfully.",

            day,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Updates one School Calendar exception.
export async function updateSchoolCalendarDay(
    req,
    res,
    next
) {
    const id =
        parseCalendarId(
            req.params.id
        );

    if (
        !id
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid School Calendar ID.",
        });
    }

    const validationResult =
        updateSchoolCalendarDaySchema.safeParse(
            req.body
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
        const day =
            await updateSchoolCalendarDayService(
                id,
                validationResult.data
            );

        return res.status(
            200
        ).json({
            message:
                "School Calendar override updated successfully.",

            day,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Deletes one School Calendar exception.
export async function deleteSchoolCalendarDay(
    req,
    res,
    next
) {
    const id =
        parseCalendarId(
            req.params.id
        );

    if (
        !id
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid School Calendar ID.",
        });
    }

    try {
        await deleteSchoolCalendarDayService(
            id
        );

        return res.status(
            200
        ).json({
            message:
                "School Calendar override removed successfully.",
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
