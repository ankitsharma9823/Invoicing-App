import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.1.81:3000/api",
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  console.log("TOKEN FROM STORAGE:", token ? "EXISTS" : "MISSING");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log("AUTH HEADER SET:", config.headers.Authorization.substring(0, 20) + "...");
  } else {
    console.log("NO TOKEN - REQUEST MAY FAIL");
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API ERROR:", error.message);
    if (error.response) {
      console.error("RESPONSE STATUS:", error.response.status);
      console.error("RESPONSE DATA:", error.response.data);
    }
    return Promise.reject(error);
  }
);

export default api;