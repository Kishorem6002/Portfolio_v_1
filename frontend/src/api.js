const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

/**
 * A central API utility for making HTTP requests to the backend.
 * This ensures consistent headers, error handling, and JSON parsing.
 */
class API {
  /**
   * Helper method to handle responses
   */
  static async _handleResponse(response) {
    const isJson = response.headers.get("content-type")?.includes("application/json");
    const data = isJson ? await response.json() : await response.text();

    if (!response.ok) {
      // Create an error with the message from the backend if available
      const error = (data && data.message) || response.statusText;
      throw new Error(error);
    }

    return data;
  }

  /**
   * Helper method to build standard headers
   */
  static _getHeaders(customHeaders = {}) {
    const headers = {
      "Content-Type": "application/json",
      ...customHeaders,
    };

    // If you add JWT authentication later, you can intercept and attach the token here:
    // const token = localStorage.getItem("token");
    // if (token) {
    //   headers["Authorization"] = `Bearer ${token}`;
    // }

    return headers;
  }

  /**
   * Performs a GET request
   * @param {string} endpoint - The API endpoint path (e.g., '/users')
   */
  static async get(endpoint, customHeaders = {}) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: "GET",
        headers: this._getHeaders(customHeaders),
      });
      return await this._handleResponse(response);
    } catch (error) {
      console.error(`[API GET ERROR] ${endpoint} -`, error.message);
      throw error;
    }
  }

  /**
   * Performs a POST request
   * @param {string} endpoint - The API endpoint path (e.g., '/contact')
   * @param {object} body - The data to be sent in the request body
   */
  static async post(endpoint, body, customHeaders = {}) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: this._getHeaders(customHeaders),
        body: JSON.stringify(body),
      });
      return await this._handleResponse(response);
    } catch (error) {
      console.error(`[API POST ERROR] ${endpoint} -`, error.message);
      throw error;
    }
  }

  /**
   * Performs a PUT request
   * @param {string} endpoint - The API endpoint path
   * @param {object} body - The data to be sent in the request body
   */
  static async put(endpoint, body, customHeaders = {}) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: "PUT",
        headers: this._getHeaders(customHeaders),
        body: JSON.stringify(body),
      });
      return await this._handleResponse(response);
    } catch (error) {
      console.error(`[API PUT ERROR] ${endpoint} -`, error.message);
      throw error;
    }
  }

  /**
   * Performs a DELETE request
   * @param {string} endpoint - The API endpoint path
   */
  static async delete(endpoint, customHeaders = {}) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: "DELETE",
        headers: this._getHeaders(customHeaders),
      });
      return await this._handleResponse(response);
    } catch (error) {
      console.error(`[API DELETE ERROR] ${endpoint} -`, error.message);
      throw error;
    }
  }
}

export default API;
