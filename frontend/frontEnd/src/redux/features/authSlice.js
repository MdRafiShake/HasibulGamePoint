import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;        // store user data
      state.isAuthenticated = true;       // mark user as logged in
    },
    logout: (state) => {
      state.user = null    // mark user as logged out
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
