/**
 * API Query Utility
 *
 * This module converts JavaScript filter objects into URL query strings.
 *
 * Example:
 *
 * {
 *   classId: 2,
 *   termId: 1,
 *   status: "ACTIVE"
 * }
 *
 * becomes:
 *
 * ?classId=2&termId=1&status=ACTIVE
 */


// Converts an object of optional filters into a URL query string.
export function buildQueryString(
    filters = {}
) {
    const params =
        new URLSearchParams();

    for (
        const [key, value]
        of Object.entries(filters)
    ) {
        if (
            value !== undefined &&
            value !== null &&
            value !== ""
        ) {
            params.set(
                key,
                String(value)
            );
        }
    }

    const query =
        params.toString();

    return query
        ? `?${query}`
        : "";
}
