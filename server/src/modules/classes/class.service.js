/**
 * Class Service Module
 *
 * Contains Class business rules and role-aware access control.
 *
 * ADMIN:
 * - can view all Classes.
 *
 * TEACHER:
 * - can view only Classes assigned to them through
 *   TeacherClassAssignment.
 * - assignment checks are scoped to Academic Year + Term.
 *
 * If a Teacher request does not explicitly include a school
 * period, the current Academic Year and current Term are used.
 */

import {
    AppError,
} from "../../utils/AppError.js";


import {
    createClass,
    findClassAccessTermById,
    findClassById,
    findClassByNameAndLevel,
    findClasses,
    findCurrentAcademicYear,
    findCurrentTermForAcademicYear,
    findTeacherAssignedClassById,
    findTeacherAssignedClasses,
    updateClass,
    updateClassStatus,
} from "./class.repository.js";


import {
    CLASS_LEVEL_MAP,
} from "./class.constants.js";


// Converts an optional request value into a positive integer ID.
function parseOptionalId(
    value,
    label
) {
    if (
        value === undefined ||
        value === null ||
        value === ""
    ) {
        return null;
    }


    const parsed =
        Number(
            value
        );


    if (
        !Number.isInteger(
            parsed
        ) ||
        parsed <= 0
    ) {
        throw new AppError(
            `Invalid ${label}.`,
            400
        );
    }


    return parsed;
}


// Validates that a Class name belongs to the selected education level.
function validateClassLevel(
    name,
    level
) {
    const allowedClasses =
        CLASS_LEVEL_MAP[
            level
        ];


    if (
        !allowedClasses ||
        !allowedClasses.includes(
            name
        )
    ) {
        throw new AppError(
            `${name} does not belong to ${level}.`,
            400
        );
    }
}


// Resolves the Academic Year and Term used when checking Teacher access.
async function resolveTeacherClassPeriod({
    academicYearId,
    termId,
}) {
    const parsedAcademicYearId =
        parseOptionalId(
            academicYearId,
            "academic year ID"
        );


    const parsedTermId =
        parseOptionalId(
            termId,
            "term ID"
        );


    if (
        Boolean(
            parsedAcademicYearId
        ) !==
        Boolean(
            parsedTermId
        )
    ) {
        throw new AppError(
            "Academic year and term must be selected together.",
            400
        );
    }


    if (
        parsedAcademicYearId &&
        parsedTermId
    ) {
        const term =
            await findClassAccessTermById(
                parsedTermId
            );


        if (!term) {
            throw new AppError(
                "Term not found.",
                404
            );
        }


        if (
            term.academicYearId !==
            parsedAcademicYearId
        ) {
            throw new AppError(
                "Selected term does not belong to the selected academic year.",
                400
            );
        }


        return {
            academicYearId:
                parsedAcademicYearId,

            termId:
                parsedTermId,
        };
    }


    const currentAcademicYear =
        await findCurrentAcademicYear();


    if (!currentAcademicYear) {
        throw new AppError(
            "No current academic year has been configured.",
            409
        );
    }


    const currentTerm =
        await findCurrentTermForAcademicYear(
            currentAcademicYear.id
        );


    if (!currentTerm) {
        throw new AppError(
            "No current term has been configured for the current academic year.",
            409
        );
    }


    return {
        academicYearId:
            currentAcademicYear.id,

        termId:
            currentTerm.id,
    };
}


// Creates a new Class after validating its structure and duplicates.
export async function createClassService(
    data
) {
    validateClassLevel(
        data.name,
        data.level
    );


    const existing =
        await findClassByNameAndLevel(
            data.name,
            data.level
        );


    if (existing) {
        throw new AppError(
            "This class already exists.",
            409
        );
    }


    return createClass({
        name:
            data.name,

        level:
            data.level,

        status:
            "ACTIVE",
    });
}


// Returns Classes according to the authenticated User's role.
export async function getClassesService({
    user,
    status,
    academicYearId,
    termId,
}) {
    if (
        user.role ===
        "ADMIN"
    ) {
        return findClasses(
            status
        );
    }


    if (
        user.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "You are not allowed to access classes.",
            403
        );
    }


    const period =
        await resolveTeacherClassPeriod({
            academicYearId,
            termId,
        });


    return findTeacherAssignedClasses({
        teacherId:
            user.id,

        academicYearId:
            period.academicYearId,

        termId:
            period.termId,

        status,
    });
}


// Returns one Class only when the authenticated User may access it.
export async function getClassByIdService({
    id,
    user,
    academicYearId,
    termId,
}) {
    if (
        user.role ===
        "ADMIN"
    ) {
        const classData =
            await findClassById(
                id
            );


        if (!classData) {
            throw new AppError(
                "Class not found.",
                404
            );
        }


        return classData;
    }


    if (
        user.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "You are not allowed to access classes.",
            403
        );
    }


    const period =
        await resolveTeacherClassPeriod({
            academicYearId,
            termId,
        });


    const classData =
        await findTeacherAssignedClassById({
            classId:
                id,

            teacherId:
                user.id,

            academicYearId:
                period.academicYearId,

            termId:
                period.termId,
        });


    if (!classData) {
        throw new AppError(
            "You are not assigned to this class for the selected term.",
            403
        );
    }


    return classData;
}


// Updates Class details.
export async function updateClassService(
    id,
    data
) {
    const existing =
        await findClassById(
            id
        );


    if (!existing) {
        throw new AppError(
            "Class not found.",
            404
        );
    }


    const name =
        data.name ??
        existing.name;


    const level =
        data.level ??
        existing.level;


    validateClassLevel(
        name,
        level
    );


    const duplicate =
        await findClassByNameAndLevel(
            name,
            level
        );


    if (
        duplicate &&
        duplicate.id !==
            id
    ) {
        throw new AppError(
            "Another class already uses this name and level.",
            409
        );
    }


    return updateClass(
        id,
        {
            name,
            level,
        }
    );
}


// Archives or restores a Class.
export async function updateClassStatusService(
    id,
    status
) {
    const existing =
        await findClassById(
            id
        );


    if (!existing) {
        throw new AppError(
            "Class not found.",
            404
        );
    }


    return updateClassStatus(
        id,
        status
    );
}
