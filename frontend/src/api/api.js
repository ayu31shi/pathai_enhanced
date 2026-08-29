import axios from "axios";

const api = axios.create({
  baseURL: "/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pathai_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const sendChatMessage = (message) => {
  return api.post("/chat", {
    message
  });
};

export const clearChatHistory = () => {
  return api.delete("/chat");
};

export default api;
