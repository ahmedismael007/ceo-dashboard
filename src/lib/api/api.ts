import axios from "axios";
import { getLocaleFromPath } from "../utils/getLocaleFromPath";
import Cookies from "js-cookie";


const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
})

api.interceptors.request.use((config) => {
    const locale = getLocaleFromPath();

    if (locale) {
        config.headers["Accept-Language"] = locale;
    }

    return config;
});

api.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = Cookies.get("auth_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }
    return config;

});

api.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const tenant_id = localStorage.getItem('tenant_id');

        if (tenant_id) {
            config.headers['X-Tenant'] = tenant_id;
        }
        return config;
    }
    return config
});

export default api;
