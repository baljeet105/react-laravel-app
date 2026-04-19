import axios from "axios";
import {useStateContext} from "./contexts/ContextProvider.jsx";

axios.defaults.withCredentials = true;
axios.defaults.withXSRFToken = true; // Required for newer Laravel versions

const axiosClient = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
});

axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("ACCESS_TOKEN");
    config.headers.Authorization = `Bearer ${token}`;
    return config;
});

axiosClient.interceptors.response.use((response) => {
    return response;
}, (error) => {
    const { response } = error;
    if (response && response.status === 401) {
        localStorage.removeItem("ACCESS_TOKEN");
       // window.location.href = "/login";
    } 

    throw error;
});


export default axiosClient;