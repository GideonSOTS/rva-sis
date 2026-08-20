import {
    assignSubjectToClassService,
    getClassSubjectsService,
    removeSubjectFromClassService
} from "./class-subject.service.js";


export async function assignSubjectToClass(
    req,
    res,
    next
) {
    const classId = Number(req.params.id);
    const subjectId = Number(req.body.subjectId);

    if (
        !Number.isInteger(classId) ||
        classId <= 0
    ) {
        return res.status(400).json({
            message: "Invalid class ID.",
        });
    }

    if (
        !Number.isInteger(subjectId) ||
        subjectId <= 0
    ) {
        return res.status(400).json({
            message: "Invalid subject ID.",
        });
    }

    try {
        const result =
            await assignSubjectToClassService(
                classId,
                subjectId
            );

        return res.status(201).json({
            message: "Subject assigned to class successfully.",
            classSubject: result,
        });
    } catch (error) {
        next(error);
    }
}

export async function getClassSubjects(
    req,
    res,
    next
) {
    const classId = Number(req.params.id);

    if (!Number.isInteger(classId) || classId <= 0) {
        return res.status(400).json({
            message: "Invalid class ID.",
        });
    }

    try {
        const subjects =
            await getClassSubjectsService(classId);

        return res.status(200).json({
            subjects,
        });
    } catch (error) {
        next(error);
    }
}

export async function removeSubjectFromClass(
    req,
    res,
    next
) {
    const classId = Number(req.params.id);
    const subjectId = Number(req.params.subjectId);

    if (
        !Number.isInteger(classId) ||
        classId <= 0 ||
        !Number.isInteger(subjectId) ||
        subjectId <= 0
    ) {
        return res.status(400).json({
            message: "Invalid class or subject ID.",
        });
    }

    try {
        await removeSubjectFromClassService(
            classId,
            subjectId
        );

        return res.status(200).json({
            message: "Subject removed from class successfully.",
        });
    } catch (error) {
        next(error);
    }
}