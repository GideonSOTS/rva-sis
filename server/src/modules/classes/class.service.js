import { AppError } from "../../utils/AppError.js";

import {
    createClass,
    findClassById,
    findClassByName,
    findClasses,
    updateClass
} from "./class.repository.js";

export async function createClassService(data) {
    const existing =
        await findClassByName(data.name);

    if (existing) {
        throw new AppError(
            "Class already exists.",
            409
        );
    }

    return createClass({
        name: data.name,
        level: data.level,
        status: "ACTIVE",
    });
}

export async function getClassesService(status) {
    return findClasses(status);
}

export async function getClassByIdService(id) {
    const schoolClass =
        await findClassById(id);

    if (!schoolClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }

    return schoolClass;
}

export async function updateClassService(
    id,
    data
) {
    const existing =
        await findClassById(id);

    if (!existing) {
        throw new AppError(
            "Class not found.",
            404
        );
    }

    if (
        data.name &&
        data.name !== existing.name
    ) {
        const duplicate =
            await findClassByName(data.name);

        if (duplicate) {
            throw new AppError(
                "Class already exists.",
                409
            );
        }
    }

    return updateClass(id, data);
}
