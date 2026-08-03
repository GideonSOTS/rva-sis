import { 
    checkAuthService,
    registerUserService
 } from "./auth.service.js";

export async function checkAuth(req, res) {
    const response = await checkAuthService();

    res.status(200).json(response);
}

export async function registerUser(req, res) {
    try {
        const user = await registerUserService(req.body);

        res.status(201).json(user);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Registration failed",
        });
    }
}
