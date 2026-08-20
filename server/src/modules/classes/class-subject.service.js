import { AppError } from "../../utils/AppError.js";
import {
    findClassById
} from "./class.repository.js";

import {
    findSubjectById
} from "../subjects/subject.repository.js";

import {
    findClassSubject,
    assignSubjectToClass,
    findSubjectsByClassId,
    removeSubjectFromClass
} from "./class-subject.repository.js";

export async function assignSubjectToClassService(
    classId,
    subjectId
) {
    const schoolClass =
        await findClassById(classId);

    if (!schoolClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }

    const subject =
        await findSubjectById(subjectId);

    if (!subject) {
        throw new AppError(
            "Subject not found.",
            404
        );
    }

    if (subject.status === "ARCHIVED") {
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

export async function getClassSubjectsService(
    classId
) {
    const schoolClass =
        await findClassById(classId);

    if (!schoolClass) {
        throw new AppError(
            "Class not found.",
            404
        );
    }

    return findSubjectsByClassId(classId);
}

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
