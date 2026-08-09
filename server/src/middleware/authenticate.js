import { verifyAccessToken } from "../config/jwt.js";

import prisma from "../lib/prisma.js";
import { findUserById } from "../modules/auth/auth.repository.js";
export async function authenticate(req, res, next) {
    try {
        const token = req.cookies.accessToken;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required.",
            });
        }

        const payload = verifyAccessToken(token);
        const user = await findUserById(payload.userId);
        // const user = await prisma.user.findUnique({
        //     where: {
        //         id: payload.userId,
        //     },
        // });

        if (!user) {
            return res.status(401).json({
                message: "User not found.",
            });
        }

        req.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        };

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token.",
        });
    }
}
