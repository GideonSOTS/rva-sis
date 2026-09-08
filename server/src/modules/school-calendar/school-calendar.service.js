/**
 * School Calendar Service
 *
 * Resolves whether a date is an active school day and manages explicit
 * exceptions to the school's normal weekly schedule.
 *
 * Default rule:
 * - Monday to Friday: open.
 * - Saturday and Sunday: closed.
 *
 * A SchoolCalendarDay database record always overrides the default rule.
 */

import {
    AppError,
} from "../../utils/AppError.js";

import {
    createSchoolCalendarDay,
    deleteSchoolCalendarDay,
    findSchoolCalendarDayByDate,
    findSchoolCalendarDayById,
    findSchoolCalendarDays,
    updateSchoolCalendarDay,
} from "./school-calendar.repository.js";


const SCHOOL_TIME_ZONE =
    "Africa/Lagos";


// Converts YYYY-MM-DD into the normalized database date key.
export function parseSchoolDateKey(
    value
) {
    const date =
        new Date(
            `${value}T00:00:00.000Z`
        );

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        throw new AppError(
            "Invalid school calendar date.",
            400
        );
    }

    return date;
}


// Returns today's normalized school date using Lagos time.
export function getTodaySchoolDateKey(
    now = new Date()
) {
    const parts =
        new Intl.DateTimeFormat(
            "en-CA",
            {
                timeZone:
                    SCHOOL_TIME_ZONE,

                year:
                    "numeric",

                month:
                    "2-digit",

                day:
                    "2-digit",
            }
        ).formatToParts(
            now
        );

    const values = {};

    for (
        const part of parts
    ) {
        if (
            part.type !==
            "literal"
        ) {
            values[
                part.type
            ] =
                part.value;
        }
    }

    return new Date(
        Date.UTC(
            Number(
                values.year
            ),

            Number(
                values.month
            ) - 1,

            Number(
                values.day
            )
        )
    );
}


// Returns the weekday abbreviation for a normalized school date.
function getSchoolWeekday(
    date
) {
    return new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone:
                SCHOOL_TIME_ZONE,

            weekday:
                "short",
        }
    ).format(
        date
    );
}


// Resolves the effective school-day state for any date.
export async function resolveSchoolDayService(
    date
) {
    const override =
        await findSchoolCalendarDayByDate(
            date
        );

    if (
        override
    ) {
        return {
            date,

            isSchoolDay:
                override.isSchoolDay,

            title:
                override.title ||
                (
                    override.isSchoolDay
                        ? "Special School Day"
                        : "School Closed"
                ),

            notes:
                override.notes ||
                null,

            source:
                "CALENDAR_OVERRIDE",

            overrideId:
                override.id,
        };
    }

    const weekday =
        getSchoolWeekday(
            date
        );

    const isWeekend =
        weekday === "Sat" ||
        weekday === "Sun";

    if (
        isWeekend
    ) {
        return {
            date,

            isSchoolDay:
                false,

            title:
                "Weekend",

            notes:
                null,

            source:
                "DEFAULT_WEEKEND",

            overrideId:
                null,
        };
    }

    return {
        date,

        isSchoolDay:
            true,

        title:
            null,

        notes:
            null,

        source:
            "DEFAULT_WEEKDAY",

        overrideId:
            null,
    };
}


// Returns all explicit calendar exceptions.
export async function getSchoolCalendarDaysService() {
    return findSchoolCalendarDays();
}


// Creates one School Calendar exception.
export async function createSchoolCalendarDayService(
    data
) {
    const date =
        parseSchoolDateKey(
            data.date
        );

    const existing =
        await findSchoolCalendarDayByDate(
            date
        );

    if (
        existing
    ) {
        throw new AppError(
            "A School Calendar override already exists for this date.",
            409
        );
    }

    return createSchoolCalendarDay({
        date,

        isSchoolDay:
            data.isSchoolDay,

        title:
            data.title ||
            null,

        notes:
            data.notes ||
            null,
    });
}


// Updates one School Calendar exception.
export async function updateSchoolCalendarDayService(
    id,
    data
) {
    const existing =
        await findSchoolCalendarDayById(
            id
        );

    if (
        !existing
    ) {
        throw new AppError(
            "School Calendar override not found.",
            404
        );
    }

    const updateData = {
        ...data,
    };

    if (
        data.date
    ) {
        const date =
            parseSchoolDateKey(
                data.date
            );

        const duplicate =
            await findSchoolCalendarDayByDate(
                date
            );

        if (
            duplicate &&
            duplicate.id !== id
        ) {
            throw new AppError(
                "A School Calendar override already exists for this date.",
                409
            );
        }

        updateData.date =
            date;
    }

    if (
        Object.prototype.hasOwnProperty.call(
            updateData,
            "title"
        )
    ) {
        updateData.title =
            updateData.title ||
            null;
    }

    if (
        Object.prototype.hasOwnProperty.call(
            updateData,
            "notes"
        )
    ) {
        updateData.notes =
            updateData.notes ||
            null;
    }

    return updateSchoolCalendarDay(
        id,
        updateData
    );
}


// Removes an override and restores the normal weekday/weekend rule.
export async function deleteSchoolCalendarDayService(
    id
) {
    const existing =
        await findSchoolCalendarDayById(
            id
        );

    if (
        !existing
    ) {
        throw new AppError(
            "School Calendar override not found.",
            404
        );
    }

    await deleteSchoolCalendarDay(
        id
    );

    return {
        id,
    };
}
