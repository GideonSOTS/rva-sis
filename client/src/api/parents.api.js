import {
    apiRequest,
} from "./client.js";

export async function getParents() {
    return apiRequest(
        "/parents"
    );
}
