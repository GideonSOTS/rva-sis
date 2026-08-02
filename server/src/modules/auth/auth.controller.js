import { checkAuthService } from "./auth.service.js";

export async function checkAuth(req, res) {
    const response = await checkAuthService();

    res.status(200).json(response);
}
