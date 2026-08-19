import {
    getMyStudentsService, //parent view of their child(ren)
    getParentStudentsService // admin view of a parent's child(ren)
} from "./parent.service.js";

export async function getParentStudents(req, res, next) {
    const parentId = Number(req.params.id);

    if (!Number.isInteger(parentId) || parentId <= 0) {
        return res.status(400).json({
            message: "Invalid parent ID.",
        });
    }

    try {
        const students =
            await getParentStudentsService(parentId);

        return res.status(200).json({
            students,
        });
    } catch (error) {
        next(error);
    }
}

export async function getMyStudents(req, res, next) {
    try {
        const parentId = req.user.id;

        const students =
            await getMyStudentsService(parentId);

        return res.status(200).json({
            students,
        });
    } catch (error) {
        next(error);
    }
}