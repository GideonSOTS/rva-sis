import { AppError } from "../../utils/AppError.js";

import {
   createParentProfile,
    findParentById,
    findParentProfileByUserId,
    findParents,
    findStudentsByParentId,
    updateParentProfile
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

export async function createParentProfileService(
    userId,
    data
) {
    const parent = await findParentById(userId);

    if (!parent) {
        throw new AppError(
            "Parent account not found.",
            404
        );
    }

    const existingProfile =
        await findParentProfileByUserId(userId);

    if (existingProfile) {
        throw new AppError(
            "Parent profile already exists.",
            409
        );
    }

    return createParentProfile({
        userId,
        phone: data.phone,
        address: data.address,
    });
}

export async function getParentsService() {
    return findParents();
}


export async function getParentProfileService(userId) {
    const parent = await findParentById(userId);

    if (!parent) {
        throw new AppError(
            "Parent account not found.",
            404
        );
    }

    const profile =
        await findParentProfileByUserId(userId);

    if (!profile) {
        throw new AppError(
            "Parent profile not found.",
            404
        );
    }

    return profile;
}

export async function updateParentProfileService(
    userId,
    data
) {
    const parent = await findParentById(userId);

    if (!parent) {
        throw new AppError(
            "Parent account not found.",
            404
        );
    }

    const profile =
        await findParentProfileByUserId(userId);

    if (!profile) {
        throw new AppError(
            "Parent profile not found.",
            404
        );
    }

    return updateParentProfile(
        userId,
        data
    );
}
