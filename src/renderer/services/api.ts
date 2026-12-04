import axios from "axios";

const Api = axios.create({
  baseURL: process.env.SAMR_DATA_HOST,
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
