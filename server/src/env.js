/**
 * @file env.js
 * @description This file is responsible for loading environment variables from the .env file and exporting them as a configuration object.
 */


import dotenv from "dotenv";

dotenv.config(); // Load environment variables from .env file

export const env = {
    PORT: process.env.PORT || 4000, 
    databaseUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET,
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    NODE_ENV: process.env.NODE_ENV || "development",
};