import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const getAxiosInstance = () => {
    const instance = axios.create({
        baseURL: BASE_URL,
        withCredentials: true,
    });

    return instance;
};
