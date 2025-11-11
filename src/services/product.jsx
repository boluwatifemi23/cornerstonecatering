import api from "./api";

// Fetch all products
export const getProducts = async () => {
  const res = await api.get("/api/products");
  return res.data.data;
};

// Fetch single product
export const getProduct = async (id) => {
  const res = await api.get(`/api/products/${id}`);
  return res.data.data;
};

// Fetch categories
export const getCategories = async () => {
  const res = await api.get("/api/categories");
  return res.data.data;
};

// Create (Admin)
export const createProduct = async (formData) => {
  const res = await api.post("/api/products", formData);
  return res.data.data;
};

// Update product (Admin)
export const updateProduct = async (id, formData) => {
  const res = await api.put(`/api/products/${id}`, formData);
  return res.data.data;
};

// Delete product (Admin)
export const deleteProduct = async (id) => {
  const res = await api.delete(`/api/products/${id}`);
  return res.data.data;
};
