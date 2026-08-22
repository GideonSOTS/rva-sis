import { AppError } from "../../utils/AppError.js";

import {
    findAcademicYearById,
    findAcademicYearByName,
    setAcademicYearCurrent,
    createAcademicYear,
    findAcademicYears,
    updateAcademicYear
    
} from "./academic-year.repository.js";

export async function getAcademicYearByIdService(id) {
    const academicYear =
        await findAcademicYearById(id);

    if (!academicYear) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    return academicYear;
}

export async function getAcademicYearsService(status) {
    return findAcademicYears(status);
}

export async function setCurrentAcademicYearService(id) {
    const existing =
        await findAcademicYearById(id);

    if (!existing) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    if (existing.status === "ARCHIVED") {
        throw new AppError(
            "Archived academic year cannot be made current.",
            409
        );
    }

    return setAcademicYearCurrent(id);
}

export async function createAcademicYearService(data) {
    const existing =
        await findAcademicYearByName(data.name);

    if (existing) {
        throw new AppError(
            "Academic year already exists.",
            409
        );
    }

    const academicYear =
        await createAcademicYear({
            name: data.name,
            startDate: data.startDate,
            endDate: data.endDate,
            isCurrent: false,
        });

    if (data.isCurrent) {
        return setAcademicYearCurrent(
            academicYear.id
        );
    }

    return academicYear;
}

export async function updateAcademicYearService(
    id,
    data
) {
    const existing =
        await findAcademicYearById(id);

    if (!existing) {
        throw new AppError(
            "Academic year not found.",
            404
        );
    }

    if (
        data.name &&
        data.name !== existing.name
    ) {
        const duplicate =
            await findAcademicYearByName(data.name);

        if (duplicate) {
            throw new AppError(
                "Academic year already exists.",
                409
            );
        }
    }

    return updateAcademicYear(id, data);
}