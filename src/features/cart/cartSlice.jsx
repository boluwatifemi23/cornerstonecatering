import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// 🔹 Fetch cart from backend (auto-load when user logs in)
export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, { rejectWithValue }) => {
  try {
    const res = await api.get("/api/cart");
    return res.data.cart; // expected: { items: [], total: number }
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: "Failed to fetch cart" });
  }
});

// 🔹 Add item to cart
export const addToCartAsync = createAsyncThunk("cart/addToCartAsync", async (item, { rejectWithValue }) => {
  try {
    const res = await api.post("/api/cart/add", item);
    return res.data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: "Failed to add to cart" });
  }
});

// 🔹 Remove item
export const removeFromCartAsync = createAsyncThunk("cart/removeFromCartAsync", async (id, { rejectWithValue }) => {
  try {
    const res = await api.delete(`/api/cart/remove/${id}`);
    return res.data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: "Failed to remove item" });
  }
});

// 🔹 Clear entire cart
export const clearCartAsync = createAsyncThunk("cart/clearCartAsync", async (_, { rejectWithValue }) => {
  try {
    const res = await api.delete("/api/cart/clear");
    return res.data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: "Failed to clear cart" });
  }
});

// ---------------- SLICE ----------------
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    total: 0,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.error = null;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(clearCartAsync.fulfilled, (state, action) => {
        state.items = [];
        state.total = 0;
      });
  },
});

export default cartSlice.reducer;
