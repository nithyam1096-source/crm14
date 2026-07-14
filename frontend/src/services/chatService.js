/**
 * Chat Service
 * Handles AI-related API calls for entity extraction and summarization
 */
import api from "./api";

const chatService = {
  /**
   * Send natural language text to the AI for entity extraction
   * @param {string} message - User's natural language input
   * @returns {Promise} Axios response with extracted data, summary, and suggested action
   */
  extract: (message) => {
    return api.post("/chat/extract", { message });
  },

  /**
   * Generate a summary for given interaction data
   * @param {Object} interactionData - Partial interaction data to summarize
   * @returns {Promise} Axios response with generated summary
   */
  summarize: (interactionData) => {
    return api.post("/chat/summarize", interactionData);
  },
};

export default chatService;
