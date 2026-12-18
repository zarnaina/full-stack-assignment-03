
import { createContext, useContext, useState } from "react";
import {
    login as authLogin,
    logout as authLogout,
    getCurrentUser,
    getToken
} from "../services/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(getCurrentUser());
    const [token, setToken] = useState(getToken());

    async function login(email, password) {
        const result = await authLogin(email, password);

        setUser(result.user);
        setToken(result.token);

        return result;
    }

    function logout() {
        authLogout();
        setUser(null);
        setToken(null);
    }

    return (
        <AuthContext.Provider
            value={{ user, token, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
