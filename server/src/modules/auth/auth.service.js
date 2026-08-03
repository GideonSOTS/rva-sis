import bcrypt from "bcrypt";

import {
    createUser,
    findUserByEmail,
} from "./auth.repository.js";

export async function checkAuthService() {
    return {
        message: "Authentication module is working",
    };
}

export async function registerUserService(data) {
    const existingUser = await findUserByEmail(data.email);

    if (existingUser) {
        throw new Error("EMAIL_EXISTS");
    }

    const passwordHash = await bcrypt.hash(
        data.password,
        10
    );

    const user = await createUser({
        name: data.name,
        email: data.email,
        passwordHash,
        role: data.role,
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
}