/**
 * Enrollment Controller Module
 *
 * Handles HTTP requests for Enrollment records.
 *
 * Read requests pass the authenticated User into the service
 * layer so Teacher access restrictions are enforced.
 */

import {
    createEnrollmentService,
    getEnrollmentByIdService,
    getEnrollmentsService,
    updateEnrollmentStatusService,
} from "./enrollment.service.js";


import {
    createEnrollmentSchema,
    getEnrollmentsSchema,
} from "./enrollment.validation.js";


// Creates an Enrollment.
export async function createEnrollment(
    req,
    res,
    next
) {
    const validationResult =
        createEnrollmentSchema.safeParse(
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
        const enrollment =
            await createEnrollmentService(
                validationResult.data
            );


        return res.status(
            201
        ).json({
            message:
                "Enrollment created successfully.",

            enrollment,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Gets Enrollment records according to authenticated User permissions.
export async function getEnrollments(
    req,
    res,
    next
) {
    const validationResult =
        getEnrollmentsSchema.safeParse(
            req.query
        );


    if (
        !validationResult.success
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid query parameters.",

            errors:
                validationResult.error.flatten(),
        });
    }


    try {
        const enrollments =
            await getEnrollmentsService({
                user:
                    req.user,

                ...validationResult.data,
            });


        return res.status(
            200
        ).json({
            enrollments,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Gets one Enrollment according to authenticated User permissions.
export async function getEnrollmentById(
    req,
    res,
    next
) {
    const id =
        Number(
            req.params.id
        );


    if (
        !Number.isInteger(
            id
        ) ||
        id <= 0
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid enrollment ID.",
        });
    }


    try {
        const enrollment =
            await getEnrollmentByIdService({
                id,

                user:
                    req.user,

                academicYearId:
                    req.query.academicYearId
                        ? Number(
                            req.query.academicYearId
                        )
                        : undefined,

                termId:
                    req.query.termId
                        ? Number(
                            req.query.termId
                        )
                        : undefined,
            });


        return res.status(
            200
        ).json({
            enrollment,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Updates Enrollment status.
export async function updateEnrollmentStatus(
    req,
    res,
    next
) {
    const id =
        Number(
            req.params.id
        );


    if (
        !Number.isInteger(
            id
        ) ||
        id <= 0
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid enrollment ID.",
        });
    }


    const status =
        req.body?.status;


    const allowedStatuses = [
        "ACTIVE",
        "COMPLETED",
        "WITHDRAWN",
    ];


    if (
        !allowedStatuses.includes(
            status
        )
    ) {
        return res.status(
            400
        ).json({
            message:
                "Invalid enrollment status.",
        });
    }


    try {
        const enrollment =
            await updateEnrollmentStatusService(
                id,
                status
            );


        return res.status(
            200
        ).json({
            message:
                "Enrollment status updated successfully.",

            enrollment,
        });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
