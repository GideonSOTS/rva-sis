import {
    addStudentParentService,
    archiveStudentService,
    createStudentService,
    getStudentByIdService,
    getStudentParentsService,
    getStudentsService,
    updateStudentService,
    } from "./student.service.js";

import {
    createStudentParentSchema,
    createStudentSchema,
    getStudentsSchema,
    updateStudentSchema
} from "./student.validation.js";

export async function createStudent(req, res, next) {
    const validationResult =
        createStudentSchema.safeParse(req.body);

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const student = await createStudentService(
            validationResult.data
        );

        return res.status(201).json({
            message: "Student created successfully.",
            student,
        });
    } catch (error) {
        next(error);
    }
}

export async function getStudents(req, res, next) {
    const validationResult =
        getStudentsSchema.safeParse(req.query);

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Invalid query parameters.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const result = await getStudentsService(
            validationResult.data
        );

        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
}

export async function getStudentById(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid student ID.",
        });
    }

    try {
        const student = await getStudentByIdService(id);

        return res.status(200).json({
            student,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateStudent(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid student ID.",
        });
    }

    const validationResult =
        updateStudentSchema.safeParse(req.body);

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const student = await updateStudentService(
            id,
            validationResult.data
        );

        return res.status(200).json({
            message: "Student updated successfully.",
            student,
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteStudent(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid student ID.",
        });
    }

    try {
        const student = await archiveStudentService(id);

        return res.status(200).json({
            message: "Student archived successfully.",
            student,
        });
    } catch (error) {
        next(error);
    }
}

export async function addStudentParent(req, res, next) {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Invalid student ID.",
        });
    }

    const validationResult =
        createStudentParentSchema.safeParse(req.body);

    if (!validationResult.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: validationResult.error.flatten(),
        });
    }

    try {
        const relationship =
            await addStudentParentService(
                studentId,
                validationResult.data
            );

        return res.status(201).json({
            message: "Parent linked to student successfully.",
            relationship,
        });
    } catch (error) {
        next(error);
    }
}

export async function getStudentParents(req, res, next) {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            message: "Invalid student ID.",
        });
    }

    try {
        const parents =
            await getStudentParentsService(studentId);

        return res.status(200).json({
            parents,
        });
    } catch (error) {
        next(error);
    }
}
