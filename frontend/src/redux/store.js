/**
 * Redux Store Configuration
 * Combines all slices into a single store with Redux Toolkit
 * Configures middleware for async thunks (RTK Query compatible)
 */
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import interactionsReducer from "./slices/interactionsSlice";
import chatReducer from "./slices/chatSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    interactions: interactionsReducer,
    chat: chatReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
