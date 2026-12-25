
import axios from "axios";

// ==========================================
// PITARA API CONFIGURATION
// ==========================================

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://pitara-zmor.onrender.com/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// ==========================================
// AUTHENTICATION TOKEN INTERCEPTOR
// ==========================================

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("pitara_token");

    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// USER REGISTRATION
// ==========================================

export const registerUser = async (userData) => {
  const formData = new FormData();

  Object.entries(userData).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      formData.append(key, value);
    }
  });

  const response = await api.post("/register/", formData);

  if (response.data.token) {
    localStorage.setItem("pitara_token", response.data.token);
  }

  if (response.data.user) {
    localStorage.setItem(
      "pitara_user",
      JSON.stringify(response.data.user)
    );
  }

  return response.data;
};

// ==========================================
// USER LOGIN
// ==========================================

export const loginUser = async (credentials) => {
  const response = await api.post("/login/", credentials);

  if (response.data.token) {
    localStorage.setItem("pitara_token", response.data.token);
  }

  if (response.data.user) {
    localStorage.setItem(
      "pitara_user",
      JSON.stringify(response.data.user)
    );
  }

  return response.data;
};

// ==========================================
// GET CURRENT LOGGED-IN USER
// ==========================================

export const getCurrentUser = async () => {
  const response = await api.get("/me/");

  return response.data.user;
};

// ==========================================
// USER LOGOUT
// ==========================================

export const logoutUser = async () => {
  try {
    await api.post("/logout/");
  } finally {
    localStorage.removeItem("pitara_token");
    localStorage.removeItem("pitara_user");
  }
};

// ==========================================
// MEMORIES BUCKET
// ==========================================

// GET ALL USER MEMORIES
export const getMemories = async () => {
  const response = await api.get("/memories/");
  return response.data;
};

// CREATE NEW MEMORY
export const createMemory = async (formData) => {
  const response = await api.post("/memories/", formData);
  return response.data;
};

// UPDATE MEMORY
export const updateMemory = async (id, data) => {
  const response = await api.patch(`/memories/${id}/`, data);
  return response.data;
};

// DELETE MEMORY
export const deleteMemory = async (id) => {
  const response = await api.delete(`/memories/${id}/`);
  return response.data;
};

// SHARE OR UNSHARE MEMORY
export const shareMemory = async (id) => {
  const response = await api.post(`/memories/${id}/share/`);
  return response.data;
};

// GET PUBLIC SHARED MEMORY
export const getSharedMemory = async (token) => {
  const response = await api.get(`/shared-memories/${token}/`);
  return response.data;
};

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default api;
