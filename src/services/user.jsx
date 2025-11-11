import api from "./api";

// Get all users (admin)
export const getUsers = async () => {
  const res = await api.get("/api/users");
  return res.data.data;
};

// Get user by ID
export const getUser = async (id) => {
  const res = await api.get(`/api/users/${id}`);
  return res.data.data;
};

// Update user (admin)
export const updateUser = async (id, data) => {
  const res = await api.put(`/api/users/${id}`, data);
  return res.data.data;
};
