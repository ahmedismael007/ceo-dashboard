import axios from "axios";
import { getLocaleFromPath } from "../utils/getLocaleFromPath";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  // Language
  const locale = getLocaleFromPath();
  if (locale) {
    config.headers["Accept-Language"] = locale;
  }

  // Token
  if (typeof window !== "undefined") {
    const token = Cookies.get("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Tenant ID
    const tenant_id = localStorage.getItem("tenant_id");
    if (tenant_id) {
      config.headers["X-Tenant"] = tenant_id;
    }
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove("auth_token");
      localStorage.removeItem("tenant_id");

      if (typeof window !== "undefined") {
        window.location.href = "/ar/authentication/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
