import { createStudentService } from "./student.service.js";
import { createStudentSchema } from "./student.validation.js";

export async function checkStudent(req, res) {
    return res.status(200).json({
        message: "Student module is working.",
    });
}

export async function createStudent(req, res) {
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
    } catch (rror) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error.",
        });
    }
}
