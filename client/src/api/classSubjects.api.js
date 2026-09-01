/**
 * Class Subject API Module
 *
 * Handles assigning subjects to classes.
 *
 * A subject is created once in the Subject table.
 * This module controls which classes offer those subjects.
 *
 * Example:
 *
 * Basic One
 *      ↓
 * Mathematics
 */


import {
    apiRequest,
} from "./client.js";



// Gets subjects assigned to a class.
export async function getClassSubjects(
    classId
) {

    return apiRequest(
        `/classes/${classId}/subjects`
    );

}



// Assigns a subject to a class.
export async function assignSubjectToClass(
    classId,
    subjectId
) {

    return apiRequest(

        `/classes/${classId}/subjects`,

        {

            method:
                "POST",

            body:
                JSON.stringify({

                    subjectId,

                }),

        }

    );

}



// Removes subject from class.
export async function removeSubjectFromClass(
    classId,
    subjectId
) {

    return apiRequest(

        `/classes/${classId}/subjects/${subjectId}`,

        {

            method:
                "DELETE",

        }

    );

}
