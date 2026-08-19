import { AppError } from "../../utils/AppError.js";

import {
    findParentById,
    findStudentsByParentId
} from "./parent.repository.js";

export async function getParentStudentsService(parentId) {
    const parent = await findParentById(parentId);

    if (!parent) {
        throw new AppError(
            "Parent not found.",
            404
        );
    }

    return findStudentsByParentId(parentId);
}

export async function getMyStudentsService(parentId) {
    const parent = await findParentById(parentId);

    if (!parent) {
        throw new AppError(
            "Parent account not found.",
            404
        );
    }

    return findStudentsByParentId(parentId);
}
