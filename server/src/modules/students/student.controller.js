import { checkStudentService } from "./student.service.js";

export async function checkStudent(req, res) {
    const response = await checkStudentService();

    return res.status(200).json(response);
}
