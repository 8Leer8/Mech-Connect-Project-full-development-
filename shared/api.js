/**
 * Shared API utilities for Mechconnect monorepo
 * 
 * This module provides common functions for interacting with the Django backend
 * that can be used by both React web and React Native applications.
 */

// Default API base URL
const DEFAULT_API_URL = 'http://127.0.0.1:8000';

/**
 * Get the hello message from the backend
 * @param {string} baseUrl - Optional base URL override (useful for production)
 * @returns {Promise<Object>} Response data from the API
 * @throws {Error} When the request fails
 */
export const getHello = async (baseUrl = DEFAULT_API_URL) => {
  try {
    const response = await fetch(`${baseUrl}/api/hello/`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching hello message:', error);
    throw error;
  }
};

/**
 * Generic API request helper
 * @param {string} endpoint - API endpoint (e.g., '/api/hello/')
 * @param {Object} options - Fetch options (method, headers, body, etc.)
 * @param {string} baseUrl - Optional base URL override
 * @returns {Promise<Object>} Response data from the API
 * @throws {Error} When the request fails
 */
export const apiRequest = async (endpoint, options = {}, baseUrl = DEFAULT_API_URL) => {
  const url = `${baseUrl}${endpoint}`;
  const config = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error making API request to ${url}:`, error);
    throw error;
  }
};

/**
 * Configuration object for API settings
 */
export const API_CONFIG = {
  BASE_URL: DEFAULT_API_URL,
  ENDPOINTS: {
    HELLO: '/api/hello/',
  },
  TIMEOUT: 10000, // 10 seconds
};

/**
 * Utility function to check if backend is reachable
 * @param {string} baseUrl - Optional base URL override
 * @returns {Promise<boolean>} True if backend is reachable, false otherwise
 */
export const checkBackendHealth = async (baseUrl = DEFAULT_API_URL) => {
  try {
    await getHello(baseUrl);
    return true;
  } catch (error) {
    return false;
  }
};