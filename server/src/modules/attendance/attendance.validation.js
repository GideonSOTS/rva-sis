/**
 * Attendance Validation
 *
 * Validates Attendance API query parameters.
 *
 * Daily checkpoint endpoints do not accept timestamps from the browser.
 * The server generates timestamps itself so users cannot falsify the
 * recorded arrival, classroom or departure time through the client.
 */

import {
    z,
} from "zod";


// Validates optional Class filtering on the daily Attendance roster.
export const attendanceRosterQuerySchema =
    z.object({
        classId:
            z.coerce
                .number()
                .int()
                .positive()
                .optional(),
    });
