/**
 * Authentication Service
 * Handles login and registration API calls
 */
import api from "./api";

const authService = {
  /**
   * Login with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise} Axios response with access_token and user data
   */
  login: (email, password) => {
    return api.post("/auth/login", { email, password });
  },

  /**
   * Register a new user
   * @param {Object} userData - { name, email, password, role }
   * @returns {Promise} Axios response with created user data
   */
  register: (userData) => {
    return api.post("/auth/register", userData);
  },

  /**
   * Get current user profile
   * @returns {Promise} Axios response with user data
   */
  getProfile: () => {
    return api.get("/auth/profile");
  },
};

export default authService;
