import axios from "axios";

const api = axios.create({
    baseURL: "", // Use empty/relative base URL to let Vite proxy redirect requests
    headers: {
        "Content-Type": "application/json",
    },
});

// Add a request interceptor
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem("token");
            // Dispatch custom event to reset state in AuthContext without page reload
            window.dispatchEvent(new Event("auth-logout"));
        }
        return Promise.reject(error);
    }
);

export default api;