export function validateRegistration(data) {
    if (!data.name) {
        return "Name is required.";
    }

    if (!data.email) {
        return "Email is required.";
    }

    if (!data.password) {
        return "Password is required.";
    }

    if (!data.role) {
        return "Role is required.";
    }

    return null;
}