import axios from "axios";

const AUTH_API = "http://localhost:8083/api/auth";

export interface RegisterRequest {
    username: string;
    firstname: string;
    lastname: string;
    email: string;
    password: string;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    username: string;
    message: string;
}

export const AuthService = {

    register: (user: RegisterRequest) => {
        return axios.post(
            `${AUTH_API}/register`,
            user
        );
    },

    login: (credentials: LoginRequest) => {
        return axios.post<AuthResponse>(
            `${AUTH_API}/login`,
            credentials
        );
    },

    logout: () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("username");
    },

    getToken: () => {
        return sessionStorage.getItem("token");
    },

    isAuthenticated: () => {
        return !!sessionStorage.getItem("token");
    }
};