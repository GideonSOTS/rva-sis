/**
 * Student Service Module
 *
 * Contains Student business rules and Teacher access control.
 *
 * ADMIN:
 * - can access every Student.
 *
 * TEACHER:
 * - can access only Students enrolled in Classes assigned to
 *   that Teacher for the relevant Academic Year and Term.
 */

import {
    AppError,
} from "../../utils/AppError.js";


import {
    archiveStudent,
    createStudent,
    createStudentParentWithPrimaryHandling,
    findStudentByAdmissionNo,
    findStudentById,
    findStudentParent,
    findStudentParents,
    findStudents,
    findTeacherAccessibleStudentById,
    findTeacherAccessibleStudents,
    updateStudent,
} from "./student.repository.js";


import {
    findParentById,
} from "../parents/parent.repository.js";


import {
    findClassAccessTermById,
    findCurrentAcademicYear,
    findCurrentTermForAcademicYear,
} from "../classes/class.repository.js";


// Resolves the school period used for Teacher Student access.
async function resolveTeacherStudentPeriod({
    academicYearId,
    termId,
}) {
    if (
        Boolean(
            academicYearId
        ) !==
        Boolean(
            termId
        )
    ) {
        throw new AppError(
            "Academic year and term must be selected together.",
            400
        );
    }


    if (
        academicYearId &&
        termId
    ) {
        const term =
            await findClassAccessTermById(
                termId
            );


        if (!term) {
            throw new AppError(
                "Term not found.",
                404
            );
        }


        if (
            term.academicYearId !==
            academicYearId
        ) {
            throw new AppError(
                "Selected term does not belong to the selected academic year.",
                400
            );
        }


        return {
            academicYearId,
            termId,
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
            "No current term has been configured.",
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


// Creates a Student after checking admission number uniqueness.
export async function createStudentService(
    data
) {
    const existingStudent =
        await findStudentByAdmissionNo(
            data.admissionNo
        );


    if (existingStudent) {
        throw new AppError(
            "Admission number already exists.",
            409
        );
    }


    const student =
        await createStudent({
            admissionNo:
                data.admissionNo,

            firstName:
                data.firstName,

            lastName:
                data.lastName,

            middleName:
                data.middleName,

            dateOfBirth:
                data.dateOfBirth
                    ? new Date(
                        data.dateOfBirth
                    )
                    : null,

            gender:
                data.gender,

            address:
                data.address,

            status:
                data.status ??
                "ACTIVE",
        });


    return student;
}


// Returns Students according to the authenticated User's role.
export async function getStudentsService({
    user,
    page,
    limit,
    search,
    status,
    academicYearId,
    termId,
}) {
    const skip =
        (
            page -
            1
        ) *
        limit;


    if (
        user.role ===
        "ADMIN"
    ) {
        const {
            students,
            total,
        } =
            await findStudents({
                skip,
                take:
                    limit,
                search,
                status,
            });


        return {
            students,

            pagination: {
                page,
                limit,
                total,

                totalPages:
                    Math.ceil(
                        total /
                        limit
                    ),
            },
        };
    }


    if (
        user.role !==
        "TEACHER"
    ) {
        throw new AppError(
            "You are not allowed to access students.",
            403
        );
    }


    const period =
        await resolveTeacherStudentPeriod({
            academicYearId,
            termId,
        });


    const {
        students,
        total,
    } =
        await findTeacherAccessibleStudents({
            teacherId:
                user.id,

            academicYearId:
                period.academicYearId,

            termId:
                period.termId,

            skip,

            take:
                limit,

            search,

            status,
        });


    return {
        students,

        pagination: {
            page,
            limit,
            total,

            totalPages:
                Math.ceil(
                    total /
                    limit
                ),
        },
    };
}


// Returns one Student only when the authenticated User has access.
export async function getStudentByIdService({
    id,
    user,
    academicYearId,
    termId,
}) {
    if (
        user.role ===
        "ADMIN"
    ) {
        const student =
            await findStudentById(
                id
            );


        if (!student) {
            throw new AppError(
                "Student not found.",
                404
            );
        }


        return student;
    }


    const period =
        await resolveTeacherStudentPeriod({
            academicYearId,
            termId,
        });


    const student =
        await findTeacherAccessibleStudentById({
            studentId:
                id,

            teacherId:
                user.id,

            academicYearId:
                period.academicYearId,

            termId:
                period.termId,
        });


    if (!student) {
        throw new AppError(
            "You are not allowed to access this student.",
            403
        );
    }


    return student;
}


// Updates an existing Student.
export async function updateStudentService(
    id,
    data
) {
    const existingStudent =
        await findStudentById(
            id
        );


    if (!existingStudent) {
        throw new AppError(
            "Student not found.",
            404
        );
    }


    if (
        data.admissionNo &&
        data.admissionNo !==
            existingStudent.admissionNo
    ) {
        const duplicateStudent =
            await findStudentByAdmissionNo(
                data.admissionNo
            );


        if (duplicateStudent) {
            throw new AppError(
                "Admission number already exists.",
                409
            );
        }
    }


    const updateData = {
        ...data,
    };


    if (
        data.dateOfBirth
    ) {
        updateData.dateOfBirth =
            new Date(
                data.dateOfBirth
            );
    }


    return updateStudent(
        id,
        updateData
    );
}


// Archives a Student.
export async function archiveStudentService(
    id
) {
    const student =
        await findStudentById(
            id
        );


    if (!student) {
        throw new AppError(
            "Student not found.",
            404
        );
    }


    if (
        student.status ===
        "ARCHIVED"
    ) {
        throw new AppError(
            "Student is already archived.",
            409
        );
    }


    return archiveStudent(
        id
    );
}


// Links a registered Parent to a Student.
export async function addStudentParentService(
    studentId,
    data
) {
    const student =
        await findStudentById(
            studentId
        );


    if (!student) {
        throw new AppError(
            "Student not found.",
            404
        );
    }


    const parent =
        await findParentById(
            data.parentId
        );


    if (!parent) {
        throw new AppError(
            "Parent not found.",
            404
        );
    }


    const existingRelationship =
        await findStudentParent(
            studentId,
            data.parentId
        );


    if (
        existingRelationship
    ) {
        throw new AppError(
            "This parent is already linked to the student.",
            409
        );
    }


    return createStudentParentWithPrimaryHandling({
        studentId,

        parentId:
            data.parentId,

        relationship:
            data.relationship,

        phone:
            data.phone,

        isPrimary:
            data.isPrimary,
    });
}


// Returns Parents only after verifying Student access.
export async function getStudentParentsService({
    studentId,
    user,
    academicYearId,
    termId,
}) {
    await getStudentByIdService({
        id:
            studentId,

        user,

        academicYearId,

        termId,
    });


    return findStudentParents(
        studentId
    );
}
