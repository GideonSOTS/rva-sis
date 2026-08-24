import { AppError } from "../../utils/AppError.js";

import {
    findAttendanceById,
    findAttendanceByEnrollmentAndDate,
    findAttendanceByEnrollmentIdsAndDate,
    createManyAttendance,
    createAttendance,
    updateAttendance,
} from "./attendance.repository.js";

import {
    findEnrollmentsByIds,
    findEnrollmentById,
} from "../enrollments/enrollment.repository.js";

export async function createAttendanceService(data) {
    const enrollment =
        await findEnrollmentById(
            data.enrollmentId
        );

    if (!enrollment) {
        throw new AppError(
            "Enrollment not found.",
            404
        );
    }

    if (enrollment.status !== "ACTIVE") {
        throw new AppError(
            "Attendance cannot be recorded for an inactive enrollment.",
            400
        );
    }

    const existingAttendance =
        await findAttendanceByEnrollmentAndDate(
            data.enrollmentId,
            data.date
        );

    if (existingAttendance) {
        throw new AppError(
            "Attendance has already been recorded for this enrollment and date.",
            409
        );
    }

    return createAttendance({
        enrollmentId: data.enrollmentId,
        date: data.date,
        status: data.status,
        remarks: data.remarks,
    });
}

export async function createBulkAttendanceService(data) {
    const enrollmentIds =
        data.records.map(
            (record) => record.enrollmentId
        );

    const enrollments =
        await findEnrollmentsByIds(
            enrollmentIds
        );

    if (
        enrollments.length !==
        enrollmentIds.length
    ) {
        throw new AppError(
            "One or more enrollments were not found.",
            404
        );
    }

    const inactiveEnrollment =
        enrollments.find(
            (enrollment) =>
                enrollment.status !== "ACTIVE"
        );

    if (inactiveEnrollment) {
        throw new AppError(
            "Attendance cannot be recorded for an inactive enrollment.",
            400
        );
    }

    const existingAttendance =
        await findAttendanceByEnrollmentIdsAndDate(
            enrollmentIds,
            data.date
        );

    if (existingAttendance.length > 0) {
        throw new AppError(
            "Attendance has already been recorded for one or more enrollments on this date.",
            409
        );
    }

    const records = data.records.map(
        (record) => ({
            enrollmentId:
                record.enrollmentId,

            date: data.date,

            status: record.status,

            remarks: record.remarks,
        })
    );

    await createManyAttendance(records);

    return {
        count: records.length,
    };
}

export async function getAttendanceByIdService(id) {
    const attendance =
        await findAttendanceById(id);

    if (!attendance) {
        throw new AppError(
            "Attendance record not found.",
            404
        );
    }

    return attendance;
}

export async function updateAttendanceService(
    id,
    data
) {
    const attendance =
        await findAttendanceById(id);

    if (!attendance) {
        throw new AppError(
            "Attendance record not found.",
            404
        );
    }

    return updateAttendance(
        id,
        data
    );
}
