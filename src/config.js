// src/config.js
export const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://visa-back-8cy9.onrender.com";

export const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
  "Content-Type": "application/json",
});
