/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext();

const parseJwt = (token) => {
    try {
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split("")
                .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                .join("")
        );
        return JSON.parse(jsonPayload);
    } catch {
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem("token"));
    const [loading, setLoading] = useState(true);
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("darkMode");
        return saved === "true" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    });

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
        toast.success("Logged out successfully");
    };

    // Auto logout on token expiry
    useEffect(() => {
        if (!token) return;

        const decoded = parseJwt(token);
        if (!decoded || !decoded.exp) return;

        const checkExpiry = () => {
            const now = Date.now() / 1000;
            if (now >= decoded.exp) {
                toast.error("Session expired. Please log in again.");
                logout();
            }
        };

        // Check immediately
        checkExpiry();

        // Check every 10 seconds
        const interval = setInterval(checkExpiry, 10000);
        return () => clearInterval(interval);
    }, [token]);

    // Handle token validation & user fetch
    useEffect(() => {
        const validateSession = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get("/users/me");
                setUser(response.data);
            } catch (err) {
                console.error("Session validation failed:", err);
                localStorage.removeItem("token");
                setToken(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        validateSession();
    }, [token]);

    // Dark mode class sync
    useEffect(() => {
        localStorage.setItem("darkMode", darkMode);
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    // Listen for axios interceptor logout event
    useEffect(() => {
        const handleAuthLogout = () => {
            setToken(null);
            setUser(null);
            toast.error("Session invalid or expired. Logged out.");
        };

        window.addEventListener("auth-logout", handleAuthLogout);
        return () => window.removeEventListener("auth-logout", handleAuthLogout);
    }, []);

    const login = async (email, password) => {
        const data = await loginUser(email, password);
        localStorage.setItem("token", data.access_token);
        setToken(data.access_token);
        return data;
    };

    const register = async (userData) => {
        return await registerUser(userData);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                register,
                logout,
                darkMode,
                setDarkMode,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
