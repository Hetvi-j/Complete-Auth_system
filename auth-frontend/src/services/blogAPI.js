import axios from "axios";

const blogAPI = axios.create({
  baseURL: "http://localhost:5000/api/v1/blog",
  withCredentials: true
});

// Add token to every request
blogAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle token refresh on 401
blogAPI.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const API = await import("./api.js").then(m => m.default);
        const res = await API.post("/refresh");

        const newAccessToken = res.data.accessToken;

        // store new token
        localStorage.setItem("accessToken", newAccessToken);

        // attach new token to request
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // retry original request
        return blogAPI(originalRequest);
      } catch (err) {
        console.log("Refresh failed, login again");

        localStorage.removeItem("accessToken");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export const createBlog = (data) => blogAPI.post("/", data);
export const getAllBlogs = () => blogAPI.get("/");
export const getBlog = (id) => blogAPI.get(`/${id}`);
export const likeBlog = (id) => blogAPI.post(`/${id}/like`);
export const getMyBlogs = () => blogAPI.get("/my");
export const updateBlog = (id, data) => blogAPI.put(`/${id}`, data);
export const deleteBlog = (id) => blogAPI.delete(`/${id}`);