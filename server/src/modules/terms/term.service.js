import { AppError } from "../../utils/AppError.js";

import {
    createTerm,
    findTermById,
    findTermByName,
    findTerms,
    setTermCurrent,
    updateTerm
} from "./term.repository.js";

import {
    findAcademicYearById
} from "../academic-years/academic-year.repository.js";

export async function createTermService(data) {
    const academicYear =
        await findAcademicYearById(
            data.academicYearId
        );

    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    if (academicYear.status === "ARCHIVED") {
        throw new AppError(
            "Cannot create a term in an archived academic year.",
            409
        );
    }

    if (
        data.startDate < academicYear.startDate ||
        data.endDate > academicYear.endDate
    ) {
        throw new AppError(
            "Term dates must fall within the academic year.",
            400
        );
    }

    const existing =
        await findTermByName(
            data.academicYearId,
            data.name
        );

    if (existing) {
        throw new AppError(
            "Term already exists in this academic year.",
            409
        );
    }

    const term = await createTerm({
        academicYearId:
            data.academicYearId,
        name: data.name,
        startDate: data.startDate,
        endDate: data.endDate,
        isCurrent: false,
    });

    if (data.isCurrent) {
        return setTermCurrent(
            term.id,
            data.academicYearId
        );
    }

    return term;
}

export async function getTermsService(filters) {
    return findTerms(filters);
}

export async function getTermByIdService(id) {
    const term =
        await findTermById(id);

    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    return term;
}

export async function updateTermService(
    id,
    data
) {
    const existing =
        await findTermById(id);

    if (!existing) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    if (data.name && data.name !== existing.name) {
        const duplicate =
            await findTermByName(
                existing.academicYearId,
                data.name
            );

        if (duplicate) {
            throw new AppError(
                "Term already exists in this academic year.",
                409
            );
        }
    }

    const startDate =
        data.startDate ??
        existing.startDate;

    const endDate =
        data.endDate ??
        existing.endDate;

    if (endDate <= startDate) {
        throw new AppError(
            "End date must be after start date.",
            400
        );
    }

    if (
        startDate < existing.academicYear.startDate ||
        endDate > existing.academicYear.endDate
    ) {
        throw new AppError(
            "Term dates must fall within the academic year.",
            400
        );
    }

    return updateTerm(id, data);
}

export async function setCurrentTermService(id) {
    const term =
        await findTermById(id);

    if (!term) {
        throw new AppError(
            "Term not found.",
            404
        );
    }

    if (term.status === "ARCHIVED") {
        throw new AppError(
            "Archived term cannot be made current.",
            409
        );
    }

    if (term.academicYear.status === "ARCHIVED") {
        throw new AppError(
            "Cannot activate a term belonging to an archived academic year.",
            409
        );
    }

    return setTermCurrent(
        id,
        term.academicYearId
    );
}
