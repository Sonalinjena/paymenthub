import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { Notify } from "notiflix";
import { environment } from "../config/environment";

const axiosInstance = axios.create();

const noAuthUrls = [
  "token",
  "hyper-mid/preAuth",
  "hyper-mid/capture",
  "mcc_list",
  "fetchProgramsByCategory",
  "fetchall",
  "fetch_all_details",
  "ledger",
  "login",
];

axiosInstance.interceptors.request.use(
  (config) => {
    const authToken = sessionStorage.getItem("CORE_SESSION");

    // Check if URL is in the no auth list
    const isNoAuthUrl = noAuthUrls.some((url) => config.url?.includes(url));
    if (isNoAuthUrl) {
      return config;
    }

    try {
      if (!authToken) {
        throw new Error("No token found");
      }

      const decoded = jwtDecode(authToken);
      const isExpired = decoded.exp * 1000 <= Date.now();

      if (isExpired) {
        Notify.failure("Session expired. Please login again.");
        setTimeout(() => {
          sessionStorage.clear();
          window.location.href = "/login";
        }, 2000);
        return Promise.reject(new Error("Token expired"));
      }

      config.headers["Authorization"] = authToken;
      config.headers["pass_key"] = environment.pass_key;
    } catch (e) {
      console.error("JWT decode failed:", e);
      Notify.failure("Invalid token. Please login again.");
      sessionStorage.clear();
      window.location.href = "/login";
      return Promise.reject(new Error("Invalid token"));
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default axiosInstance;
