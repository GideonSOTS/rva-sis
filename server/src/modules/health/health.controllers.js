import { getHealthStatus } from "./health.service.js";

export async function healthCheck(req, res) {
    try {
        const health = await getHealthStatus();

        res.status(200).json(health);
    } catch (error) {
        res.status(500).json({
            status: "error",
            database: "disconnected"
        });
    }
}
