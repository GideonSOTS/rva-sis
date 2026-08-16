import { AppError } from "../../utils/AppError.js";
import {
    archiveStudent,
    createStudent,
    findStudentByAdmissionNo,
    findStudentById,
    findStudents,
    updateStudent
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

export async function getStudentsService({
    page,
    limit,
    search,
    status,
}) {
    const skip = (page - 1) * limit;

    const { students, total } = await findStudents({
        skip,
        take: limit,
        search,
        status,
    });

    return {
        students,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
}

export async function getStudentByIdService(id) {
    const student = await findStudentById(id);

    if (!student) {
        throw new AppError(
            "Student not found.",
            404
        );
    }

    return student;
}

export async function updateStudentService(id, data) {
    const existingStudent = await findStudentById(id);

    if (!existingStudent) {
        throw new AppError(
            "Student not found.",
            404
        );
    }

    if (
        data.admissionNo &&
        data.admissionNo !== existingStudent.admissionNo
    ) {
        const duplicateStudent =
            await findStudentByAdmissionNo(
                data.admissionNo
            );

        if (duplicateStudent) {
            throw new AppError(
                "Admission number already exists.",
                409
            );
        }
    }

    const updateData = {
        ...data,
    };

    if (data.dateOfBirth) {
        updateData.dateOfBirth =
            new Date(data.dateOfBirth);
    }

    return updateStudent(id, updateData);
}

export async function archiveStudentService(id) {
    const student = await findStudentById(id);

    if (!student) {
        throw new AppError(
            "Student not found.",
            404
        );
    }

    if (student.status === "ARCHIVED") {
        throw new AppError(
            "Student is already archived.",
            409
        );
    }

    return archiveStudent(id);
}