import axiosInstance from "./axiosInstance";
import { environment } from "../config/environment";

export const apiService = {
  tokenForAdmin: async (username, password) => {
    const body = {
      grant_type: "password",
      username,
      password,
    };

    const response = await axiosInstance.post(environment.tokenApi, body, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${environment.token}`,
        "Geo-Location":
          "eyJkZXZpY2UiOiJXRUIiLCJsYXRpdHVkZSI6MjAuMzQxOTkzMywibG9uZ2l0dWRlIjo4NS44MDYyMTk2LCJjaXR5IjoiQmh1YmFuZXNod2FyIiwiY291bnRyeSI6IkluZGlhIiwiY29udGluZW50IjoiQXNpYSJ9",
      },
    });
    return response.data;
  },

  fetchAllFee: async () => {
    const response = await axiosInstance.get(
      `${environment.baseAuth}/${environment.endpoints.fetch_all_fee}`,
    );
    return response.data;
  },

  // Remaining API methods will be added as we progress through other modules
};
