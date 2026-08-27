import {
    apiRequest,
} from "./client.js";

export async function getStudents(
    {
        page = 1,
        limit = 10,
        search = "",
        status = "",
    } = {}
) {
    const params =
        new URLSearchParams({
            page: String(page),
            limit: String(limit),
        });

    if (search) {
        params.set(
            "search",
            search
        );
    }

    if (status) {
        params.set(
            "status",
            status
        );
    }

    return apiRequest(
        `/students?${params.toString()}`
    );
}

export async function getStudentById(
    id
) {
    return apiRequest(
        `/students/${id}`
    );
}

export async function createStudent(
    studentData
) {
    return apiRequest(
        "/students",
        {
            method: "POST",
            body: JSON.stringify(
                studentData
            ),
        }
    );
}

export async function updateStudent(
    id,
    studentData
) {
    return apiRequest(
        `/students/${id}`,
        {
            method: "PATCH",
            body: JSON.stringify(
                studentData
            ),
        }
    );
}

export async function archiveStudent(
    id
) {
    return apiRequest(
        `/students/${id}`,
        {
            method: "DELETE",
        }
    );
}

export async function getStudentParents(
    studentId
) {
    return apiRequest(
        `/students/${studentId}/parents`
    );
}

export async function addStudentParent(
    studentId,
    relationshipData
) {
    return apiRequest(
        `/students/${studentId}/parents`,
        {
            method: "POST",
            body: JSON.stringify(
                relationshipData
            ),
        }
    );
}
