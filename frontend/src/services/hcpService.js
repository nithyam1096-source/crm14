/**
 * HCP (Healthcare Professional) Service
 * Fetches doctor/HCP data for searchable dropdowns
 */
import api from "./api";

const hcpService = {
  /**
   * Fetch all HCPs with optional search
   * @param {Object} params - { search, specialty, page, limit }
   * @returns {Promise} Axios response with HCP list
   */
  getAll: (params = {}) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value);
      }
    });
    return api.get(`/hcps?${queryParams.toString()}`);
  },

  /**
   * Fetch a single HCP by ID
   * @param {string} id - HCP ID
   * @returns {Promise} Axios response with HCP data
   */
  getById: (id) => {
    return api.get(`/hcps/${id}`);
  },

  /**
   * Create a new HCP
   * @param {Object} data - HCP data
   * @returns {Promise} Axios response with created HCP
   */
  create: (data) => {
    return api.post("/hcps", data);
  },
};

export default hcpService;
