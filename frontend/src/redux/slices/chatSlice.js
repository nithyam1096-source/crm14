/**
 * Chat Redux Slice
 * Manages AI conversation state
 * Handles sending messages, extracting entities, and generating summaries
 */
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import chatService from "../../services/chatService";

// Send a message to the AI and get extracted data
export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (message, { rejectWithValue }) => {
    try {
      const response = await chatService.extract(message);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail ||
          "AI extraction failed. Please try again."
      );
    }
  }
);

// Request an AI-generated summary
export const generateSummary = createAsyncThunk(
  "chat/generateSummary",
  async (interactionData, { rejectWithValue }) => {
    try {
      const response = await chatService.summarize(interactionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to generate summary."
      );
    }
  }
);

const initialState = {
  messages: [],
  extractedData: null,
  summary: null,
  suggestedAction: null,
  loading: false,
  error: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addUserMessage: (state, action) => {
      state.messages.push({ role: "user", content: action.payload });
    },
    addBotMessage: (state, action) => {
      state.messages.push({ role: "bot", content: action.payload });
    },
    clearChat: (state) => {
      state.messages = [];
      state.extractedData = null;
      state.summary = null;
      state.suggestedAction = null;
      state.error = null;
    },
    clearExtractedData: (state) => {
      state.extractedData = null;
    },
    clearChatError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Send Message / Extract Entities
      .addCase(sendMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.extractedData = action.payload.extracted_data;
        state.summary = action.payload.summary;
        state.suggestedAction = action.payload.suggested_action;
        state.messages.push({
          role: "bot",
          content: JSON.stringify(action.payload, null, 2),
        });
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Generate Summary
      .addCase(generateSummary.pending, (state) => {
        state.loading = true;
      })
      .addCase(generateSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload.summary;
      })
      .addCase(generateSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addUserMessage,
  addBotMessage,
  clearChat,
  clearExtractedData,
  clearChatError,
} = chatSlice.actions;
export default chatSlice.reducer;
