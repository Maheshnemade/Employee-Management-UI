import axios from "axios";

const Api = axios.create({
    baseURL: "http://localhost:8083",
    headers: {
        "Content-Type": "application/json"
    }
});

// Automatically attach JWT to every request
Api.interceptors.request.use(
    (config) => {

        const token = sessionStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }

    
);

Api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response?.status === 401) {

            sessionStorage.removeItem("token");
            sessionStorage.removeItem("username");

            window.location.assign("/login");
        }

        return Promise.reject(error);
    }
);

export default Api;