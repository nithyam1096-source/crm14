/**
 * Interactions Redux Slice
 * Manages CRUD operations for HCP interactions
 * Handles list fetching, creation, detail view, updates, and deletion
 */
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import interactionService from "../../services/interactionService";

// Fetch all interactions with optional filters
export const fetchInteractions = createAsyncThunk(
  "interactions/fetchAll",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await interactionService.getAll(filters);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to fetch interactions."
      );
    }
  }
);

// Fetch a single interaction by ID
export const fetchInteractionById = createAsyncThunk(
  "interactions/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await interactionService.getById(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to fetch interaction."
      );
    }
  }
);

// Create a new interaction
export const createInteraction = createAsyncThunk(
  "interactions/create",
  async (interactionData, { rejectWithValue }) => {
    try {
      const response = await interactionService.create(interactionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to create interaction."
      );
    }
  }
);

// Update an existing interaction
export const updateInteraction = createAsyncThunk(
  "interactions/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await interactionService.update(id, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to update interaction."
      );
    }
  }
);

// Delete an interaction
export const deleteInteraction = createAsyncThunk(
  "interactions/delete",
  async (id, { rejectWithValue }) => {
    try {
      await interactionService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to delete interaction."
      );
    }
  }
);

const initialState = {
  items: [],
  selectedItem: null,
  totalCount: 0,
  loading: false,
  error: null,
};

const interactionsSlice = createSlice({
  name: "interactions",
  initialState,
  reducers: {
    clearSelectedInteraction: (state) => {
      state.selectedItem = null;
    },
    clearInteractionError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All
      .addCase(fetchInteractions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.interactions;
        state.totalCount = action.payload.total;
      })
      .addCase(fetchInteractions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch By ID
      .addCase(fetchInteractionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInteractionById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedItem = action.payload;
      })
      .addCase(fetchInteractionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create
      .addCase(createInteraction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createInteraction.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        state.totalCount += 1;
      })
      .addCase(createInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update
      .addCase(updateInteraction.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateInteraction.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex((i) => i.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
        if (state.selectedItem?.id === action.payload.id) {
          state.selectedItem = action.payload;
        }
      })
      .addCase(updateInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete
      .addCase(deleteInteraction.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteInteraction.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((i) => i.id !== action.payload);
        state.totalCount -= 1;
      })
      .addCase(deleteInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedInteraction, clearInteractionError } =
  interactionsSlice.actions;
export default interactionsSlice.reducer;
