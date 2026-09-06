/**
 * Class Subject Controller Module
 *
 * Handles HTTP requests for Subjects assigned to Classes.
 *
 * Teacher reads pass the authenticated User to the service
 * layer so Class assignment permissions are enforced.
 */

import {
    assignSubjectToClassService,
    getClassSubjectsService,
    removeSubjectFromClassService,
} from "./class-subject.service.js";


// Converts route values into positive numeric IDs.
function parseId(
    value
) {
    const id =
        Number(
            value
        );


    if (
        !Number.isInteger(
            id
        ) ||
        id <= 0
    ) {
        return null;
    }


    return id;
}


// Assigns a Subject to a Class.
export async function assignSubjectToClass(
    req,
    res,
    next
) {
    const classId =
        parseId(
            req.params.id
        );


    const subjectId =
        parseId(
            req.body.subjectId
        );


    if (!classId) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid class ID.",
            });
    }


    if (!subjectId) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid subject ID.",
            });
    }


    try {
        const result =
            await assignSubjectToClassService(
                classId,
                subjectId
            );


        return res
            .status(201)
            .json({
                message:
                    "Subject assigned to class successfully.",

                classSubject:
                    result,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Gets Subjects only when the authenticated User can access the Class.
export async function getClassSubjects(
    req,
    res,
    next
) {
    const classId =
        parseId(
            req.params.id
        );


    if (!classId) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid class ID.",
            });
    }


    try {
        const subjects =
            await getClassSubjectsService({
                classId,

                user:
                    req.user,

                academicYearId:
                    req.query.academicYearId,

                termId:
                    req.query.termId,
            });


        return res
            .status(200)
            .json({
                subjects,
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}


// Removes a Subject from a Class.
export async function removeSubjectFromClass(
    req,
    res,
    next
) {
    const classId =
        parseId(
            req.params.id
        );


    const subjectId =
        parseId(
            req.params.subjectId
        );


    if (
        !classId ||
        !subjectId
    ) {
        return res
            .status(400)
            .json({
                message:
                    "Invalid class or subject ID.",
            });
    }


    try {
        await removeSubjectFromClassService(
            classId,
            subjectId
        );


        return res
            .status(200)
            .json({
                message:
                    "Subject removed from class successfully.",
            });
    } catch (
        error
    ) {
        next(
            error
        );
    }
}
