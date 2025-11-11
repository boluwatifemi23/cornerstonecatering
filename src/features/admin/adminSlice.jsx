// src/features/admin/adminSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: null,           // sales, users, etc.
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchSuccess: (state, action) => {
      state.loading = false;
      state.stats = action.payload;
    },
    fetchFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearAdminData: (state) => {
      state.stats = null;
    },
  },
});

export const { fetchStart, fetchSuccess, fetchFailure, clearAdminData } =
  adminSlice.actions;

export default adminSlice.reducer;
