import axios from "axios";

export const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_ROUTE}/api`,
  // timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    // console.log("➡️ Request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    // console.log("✅ Response:", response.status, response.config.url);
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // console.log("⛔ Unauthorized - Please login again");
    }

    return Promise.reject(error);
  },
);
