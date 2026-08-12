import {
    createStudentService,
    getStudentsService,
} from "./student.service.js";

import {
    createStudentSchema,
    getStudentsSchema,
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