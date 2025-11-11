import api from "./api";

// Create new order
export const createOrder = async (orderData) => {
  const res = await api.post("/api/orders", orderData);
  return res.data.data;
};

// Get my orders (logged-in user)
export const getMyOrders = async () => {
  const res = await api.get("/api/orders/my-orders");
  return res.data.data;
};

// Admin: Get all orders
export const getAllOrders = async () => {
  const res = await api.get("/api/orders");
  return res.data.data;
};

// Admin: Update order status
export const updateOrderStatus = async (id, status) => {
  const res = await api.put(`/api/orders/${id}/status`, { status });
  return res.data.data;
};
