/**
 * Utility helpers for the frontend
 */

/**
 * Format a date string to a readable format
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date
 */
export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const options = { year: "numeric", month: "short", day: "numeric" };
  return new Date(dateString).toLocaleDateString("en-US", options);
};

/**
 * Format a datetime string to include time
 * @param {string} dateString - ISO datetime string
 * @returns {string} Formatted datetime
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return "N/A";
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Date(dateString).toLocaleDateString("en-US", options);
};

/**
 * Get color badge for interaction type
 * @param {string} type - Interaction type
 * @returns {string} Tailwind CSS class
 */
export const getInteractionTypeBadge = (type) => {
  const badges = {
    "In-person": "bg-green-100 text-green-700",
    Call: "bg-blue-100 text-blue-700",
    Video: "bg-purple-100 text-purple-700",
    Email: "bg-yellow-100 text-yellow-700",
  };
  return badges[type] || "bg-gray-100 text-gray-700";
};

/**
 * Truncate text to a maximum length
 * @param {string} text - Input text
 * @param {number} maxLength - Maximum characters
 * @returns {string} Truncated text with ellipsis
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

/**
 * Generate initials from a name
 * @param {string} name - Full name
 * @returns {string} Initials (max 2 characters)
 */
export const getInitials = (name) => {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Predefined list of products for the CRM
 */
export const PRODUCTS = [
  "CardioPlus",
  "NeuroShield",
  "ImmunoBoost",
  "RespiCare",
  "DermaGlow",
  "GastroEase",
  "OncoGuard",
  "OrthoFlex",
  "PediatricCare",
  "EndoBalance",
];

/**
 * Predefined interaction types
 */
export const INTERACTION_TYPES = ["In-person", "Call", "Video", "Email"];

/**
 * Predefined specialties
 */
export const SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Immunology",
  "Pulmonology",
  "Dermatology",
  "Gastroenterology",
  "Oncology",
  "Orthopedics",
  "Pediatrics",
  "Endocrinology",
  "General Practice",
  "Internal Medicine",
];
