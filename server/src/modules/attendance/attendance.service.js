import { AppError } from "../../utils/AppError.js";

import {
    findAttendanceById,
    findAttendanceByEnrollmentAndDate,
    createAttendance,
    updateAttendance,
} from "./attendance.repository.js";

import {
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
