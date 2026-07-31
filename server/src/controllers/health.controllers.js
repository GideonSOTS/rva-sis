import { getHealthStatus } from "../services/health.service.js";
import { getOptionalHealthStatus } from "../services/health.service.js";

export function healthCheck (req, res) {
    const data = getHealthStatus();
    res.status(200).json(data);
}

export function optionalHealthCheck (req, res) {
    const data = getOptionalHealthStatus();
    res.status(200).json(data)
}