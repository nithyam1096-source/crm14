/**
 * UI Redux Slice
 * Manages global UI state
 * Controls sidebar visibility, active modals, loading overlays, and theme
 */
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: true,
  sidebarCollapsed: false,
  activeModal: null,
  loadingOverlay: false,
  theme: localStorage.getItem("theme") || "light",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    toggleSidebarCollapse: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    openModal: (state, action) => {
      state.activeModal = action.payload;
    },
    closeModal: (state) => {
      state.activeModal = null;
    },
    setLoadingOverlay: (state, action) => {
      state.loadingOverlay = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem("theme", action.payload);
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  toggleSidebarCollapse,
  openModal,
  closeModal,
  setLoadingOverlay,
  setTheme,
} = uiSlice.actions;
export default uiSlice.reducer;
