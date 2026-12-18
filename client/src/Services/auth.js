
import { LocalStorageRepo, User } from "./repo.js";
import { AuthError } from "./middleware.js";

const usersRepo = new LocalStorageRepo("taskboard.users");

async function hashPassword(password) {
    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

export async function register(name, email, password) {
    if (!name || !email || password.length < 6) {
        throw new Error("Enter valid registration details");
    }

    const existing = usersRepo.findOneBy("email", email.toLowerCase());

    if (existing) {
        throw new Error("Email already registered");
    }

    const passwordHash = await hashPassword(password);

    const user = new User(name, email.toLowerCase(), passwordHash);

    usersRepo.save(user);

    return user;
}

export async function login(email, password) {
    const user = usersRepo.findOneBy("email", email.toLowerCase());

    if (!user) {
        throw new AuthError("Invalid email or password");
    }

    const passwordHash = await hashPassword(password);

    if (user.passwordHash !== passwordHash) {
        throw new AuthError("Invalid email or password");
    }

    const token = {
        value: crypto.randomUUID(),
        userId: user.id,
        expiresAt: Date.now() + 60 * 60 * 1000
    };

    localStorage.setItem("taskboard.token", JSON.stringify(token));
    localStorage.setItem("taskboard.currentUser", JSON.stringify(user));

    return { user, token };
}

export function getCurrentUser() {
    return JSON.parse(
        localStorage.getItem("taskboard.currentUser") || "null"
    );
}

export function getToken() {
    return JSON.parse(
        localStorage.getItem("taskboard.token") || "null"
    );
}

export function logout() {
    localStorage.removeItem("taskboard.token");
    localStorage.removeItem("taskboard.currentUser");
}
