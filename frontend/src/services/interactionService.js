/**
 * Interaction Service
 * Handles all CRUD operations for HCP interactions
 */
import api from "./api";

const interactionService = {
  /**
   * Fetch all interactions with optional query filters
   * @param {Object} filters - { page, limit, doctor_name, date_from, date_to }
   * @returns {Promise} Axios response with interactions array and total count
   */
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.append(key, value);
      }
    });
    return api.get(`/interactions?${params.toString()}`);
  },

  /**
   * Fetch a single interaction by ID
   * @param {string} id - Interaction ID
   * @returns {Promise} Axios response with interaction data
   */
  getById: (id) => {
    return api.get(`/interactions/${id}`);
  },

  /**
   * Create a new interaction
   * @param {Object} data - Interaction form data
   * @returns {Promise} Axios response with created interaction
   */
  create: (data) => {
    return api.post("/interactions", data);
  },

  /**
   * Update an existing interaction
   * @param {string} id - Interaction ID
   * @param {Object} data - Updated fields
   * @returns {Promise} Axios response with updated interaction
   */
  update: (id, data) => {
    return api.put(`/interactions/${id}`, data);
  },

  /**
   * Delete an interaction
   * @param {string} id - Interaction ID
   * @returns {Promise} Axios response
   */
  delete: (id) => {
    return api.delete(`/interactions/${id}`);
  },
};

export default interactionService;
