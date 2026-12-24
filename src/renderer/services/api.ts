import axios from "axios";

const Api = axios.create({
  headers: { "Content-Type": "application/json" },
});

Api.interceptors.request.use(async (config) => {
  const [baseURL, token] = await Promise.all([
    window.electron.get_api_url(),
    window.electron.get_token(),
  ]);

  config.baseURL = baseURL;

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  return config;
});

export default Api;
