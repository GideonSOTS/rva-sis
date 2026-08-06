import bcrypt from "bcrypt";
import prisma from "../../lib/prisma.js";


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