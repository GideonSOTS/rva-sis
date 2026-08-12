import { AppError } from "../../utils/AppError.js";
import {
    createStudent,
    findStudentByAdmissionNo,
} from "./student.repository.js";

export async function createStudentService(data) {
    const existingStudent =
        await findStudentByAdmissionNo(data.admissionNo);

    if (existingStudent) {
        throw new AppError(
            "Admission number already exists.",
            409
        );
    }

    const student = await createStudent({
        admissionNo: data.admissionNo,
        firstName: data.firstName,
        lastName: data.lastName,
        middleName: data.middleName,
        dateOfBirth: data.dateOfBirth
            ? new Date(data.dateOfBirth)
            : null,
        gender: data.gender,
        address: data.address,
        status: data.status ?? "ACTIVE",
    });

    return {
        id: student.id,
        admissionNo: student.admissionNo,
        firstName: student.firstName,
        lastName: student.lastName,
        middleName: student.middleName,
        dateOfBirth: student.dateOfBirth,
        gender: student.gender,
        address: student.address,
        status: student.status,
        createdAt: student.createdAt,
        updatedAt: student.updatedAt,
    };
}