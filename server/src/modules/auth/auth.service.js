import bcrypt from "bcrypt";
import prisma from "../../lib/prisma.js";
import jwt from "jsonwebtoken";
import { findUserByEmail } from "./auth.repository.js";

export async function checkAuthService() {
    return {
        message: "Authentication module is working"
    };
}

export async function registerUserService(data) {
    const hashedPassword = await bcrypt.hash(
        data.password,
        10
    );

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash: hashedPassword,
            role: data.role,
        },
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
}

export async function loginUserService(data) {
    const user = await findUserByEmail(data.email);

    if (!user) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const passwordMatches = await bcrypt.compare(
        data.password,
        user.passwordHash
    );

    if (!passwordMatches) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const token = jwt.sign(
        {
            userId: user.id,
            role: user.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN,
        }
    );

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
}
