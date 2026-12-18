
export function withLogging(fn, name) {
    return function (...args) {
        console.log("Calling:", name);
        console.log("Arguments:", args);

        try {
            const result = fn.apply(this, args);
            console.log("Result:", result);
            return result;
        } catch (error) {
            console.log("Error:", error.message);
            throw error;
        }
    };
}

export function parseId(value) {
    const id = Number(value);

    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Invalid ID");
    }

    return id;
}

export class AuthError extends Error {
    constructor(message) {
        super(message);
        this.name = "AuthError";
    }
}

export function requireAuth(fn) {
    return function (...args) {
        const token = JSON.parse(
            localStorage.getItem("taskboard.token") || "null"
        );

        if (!token || token.expiresAt < Date.now()) {
            throw new AuthError("Unauthorized: Please login first");
        }

        return fn.apply(this, args);
    };
}
