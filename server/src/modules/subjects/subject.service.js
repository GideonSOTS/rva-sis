import { AppError } from "../../utils/AppError.js";

import {
    createSubject,
    findSubjectById,
    findSubjectByCode,
    findSubjects,
    updateSubject
} from "./subject.repository.js";

export async function createSubjectService(data) {
    const existing =
        await findSubjectByCode(data.code);

    if (existing) {
        throw new AppError(
            "Subject code already exists.",
            409
        );
    }

    return createSubject({
        name: data.name,
        code: data.code,
        status: "ACTIVE",
    });
}

export async function getSubjectsService(status) {
    return findSubjects(status);
}

export async function getSubjectByIdService(id) {
    const subject =
        await findSubjectById(id);

    if (!subject) {
        throw new AppError(
            "Subject not found.",
            404
        );
    }

    return subject;
}

export async function updateSubjectService(
    id,
    data
) {
    const existing =
        await findSubjectById(id);

    if (!existing) {
        throw new AppError(
            "Subject not found.",
            404
        );
    }

    if (
        data.code &&
        data.code !== existing.code
    ) {
        const duplicate =
            await findSubjectByCode(
                data.code
            );

        if (duplicate) {
            throw new AppError(
                "Subject code already exists.",
                409
            );
        }
    }

    return updateSubject(id, data);
}
