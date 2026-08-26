const API_BASE_URL = "/api";

export async function apiRequest(
    endpoint,
    options = {}
) {
    const headers = {
        ...options.headers,
    };

    if (options.body) {
        headers["Content-Type"] =
            "application/json";
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,
            credentials: "include",
            headers,
        }
    );

    const contentType =
        response.headers.get(
            "content-type"
        );

    const data =
        contentType?.includes(
            "application/json"
        )
            ? await response.json()
            : null;

    if (!response.ok) {
        const error = new Error(
            data?.message ||
            "Something went wrong."
        );

        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
}
