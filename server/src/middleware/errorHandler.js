import { Prisma } from "@prisma/client";

export function errorHandler(error, req, res, next) {
    console.error(error);

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "A record with this value already exists.",
            });
        }
    }

    if (error.statusCode && error.isOperational) {
        return res.status(error.statusCode).json({
            message: error.message,
        });
    }

    return res.status(500).json({
        message: "Internal server error.",
    });
}