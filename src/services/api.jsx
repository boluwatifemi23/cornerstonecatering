// src/services/api.jsx
import axios from "axios";

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5003";

// ✅ Create an Axios instance
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // 🔥 ensures cookies (JWT token) are sent automatically
//   headers: {
//     "Content-Type": "application/json",
//   },
});

// 🚫 Removed all localStorage/token logic — we rely entirely on cookies now

// ✅ Optional global error handler (helps catch session expiry)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("⚠️ Unauthorized or session expired.");
      // Optionally: redirect to login or dispatch logout
    //   window.location.href = "auth/Login.jsx";
    }
    return Promise.reject(error);
  }
);

export default api;
