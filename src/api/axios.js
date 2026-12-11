import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Let Axios/browser set the multipart boundary.
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    console.log("Request:", config.method, config.url);
    console.log("Authorization token attached:", !!token);

    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
