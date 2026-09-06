/**
 * Class Subject Service Module
 *
 * Manages Subjects assigned to Classes.
 *
 * Administrator write operations remain unrestricted.
 *
 * Teacher read operations verify that the Teacher is assigned
 * to the requested Class for the relevant Academic Year + Term
 * before any Subject information is returned.
 */

import {
    AppError,
} from "../../utils/AppError.js";


import {
    findClassById,
} from "./class.repository.js";


import {
    getClassByIdService,
} from "./class.service.js";


import {
    findSubjectById,
} from "../subjects/subject.repository.js";


import {
    assignSubjectToClass,
    findClassSubject,
    findSubjectsByClassId,
    removeSubjectFromClass,
} from "./class-subject.repository.js";


// Assigns a Subject to a Class.
export async function assignSubjectToClassService(
    classId,
    subjectId
) {
    const schoolClass =
        await findClassById(
            classId
        );


    if (!schoolClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }


    const subject =
        await findSubjectById(
            subjectId
        );


    if (!subject) {
        throw new AppError(
            "Subject not found.",
            404
        );
    }


    if (
        subject.status ===
        "ARCHIVED"
    ) {
        throw new AppError(
            "Archived subject cannot be assigned.",
            409
        );
    }


    const existing =
        await findClassSubject(
            classId,
            subjectId
        );


    if (existing) {
        throw new AppError(
            "Subject is already assigned to this class.",
            409
        );
    }


    return assignSubjectToClass(
        classId,
        subjectId
    );
}


// Returns Class Subjects only after verifying Class access.
export async function getClassSubjectsService({
    classId,
    user,
    academicYearId,
    termId,
}) {
    await getClassByIdService({
        id:
            classId,

        user,

        academicYearId,

        termId,
    });


    return findSubjectsByClassId(
        classId
    );
}


// Removes a Subject assignment from a Class.
export async function removeSubjectFromClassService(
    classId,
    subjectId
) {
    const existing =
        await findClassSubject(
            classId,
            subjectId
        );


    if (!existing) {
        throw new AppError(
            "Subject is not assigned to this class.",
            404
        );
    }


    return removeSubjectFromClass(
        classId,
        subjectId
    );
}
