/**
 * FindMate AI - Centralized API Service
 * Encapsulates all REST calls to the FastAPI backend.
 */

// Allow override via Vite env or fallback to localhost:8000
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');

/**
 * Generic fetch wrapper with error handling and JSON parsing
 */
async function fetchFromApi(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      let errorDetail = `Server error (Status: ${response.status})`;
      try {
        const errorData = await response.json();
        if (errorData.detail) {
          if (Array.isArray(errorData.detail)) {
            errorDetail = errorData.detail
              .map((d) => {
                const field = Array.isArray(d.loc) ? d.loc[d.loc.length - 1] : null;
                const msg = d.msg || d.message || 'Invalid input';
                return field && field !== 'body' ? `${field}: ${msg}` : msg;
              })
              .join('; ');
          } else {
            errorDetail = errorData.detail;
          }
        }
      } catch (jsonErr) {
        // Response was not JSON
      }
      throw new Error(errorDetail);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error(
        `Unable to connect to FindMate AI server. Please make sure the backend is running at ${API_BASE_URL}.`
      );
    }
    throw error;
  }
}

export const api = {
  /**
   * Health check endpoint
   */
  getHealth: () => fetchFromApi('/api/health'),

  /**
   * Fetch reports with optional report_type filter ('lost' or 'found')
   */
  getReports: (reportType = null) => {
    const query = reportType ? `?report_type=${encodeURIComponent(reportType)}` : '';
    return fetchFromApi(`/api/reports${query}`);
  },

  /**
   * Fetch a single report by its ID
   */
  getReportById: (id) => fetchFromApi(`/api/reports/${id}`),

  /**
   * Submit a lost item report
   */
  createLostReport: (reportData) =>
    fetchFromApi('/api/reports/lost', {
      method: 'POST',
      body: JSON.stringify(reportData),
    }),

  /**
   * Submit a found item report
   */
  createFoundReport: (reportData) =>
    fetchFromApi('/api/reports/found', {
      method: 'POST',
      body: JSON.stringify(reportData),
    }),
};
