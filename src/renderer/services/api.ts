import axios from "axios";

const Api = axios.create({
  baseURL: "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
});

Api.interceptors.request.use(async (config) => {
  const token = (await window.electron.get_token()) as string;

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  return config;
});

export default Api;
