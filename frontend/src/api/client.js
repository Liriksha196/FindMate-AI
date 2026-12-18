/**
 * FindMate AI API Client
 * Centralized async helper for FastAPI backend endpoints.
 */

const BASE_URL = '';

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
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
      let errorDetail = `HTTP Error ${response.status}`;
      try {
        const errorData = await response.json();
        errorDetail = errorData.detail || errorDetail;
      } catch (e) {}
      throw new Error(errorDetail);
    }
    return await response.json();
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  getHealth: () => request('/api/health'),
  getStats: () => request('/api/stats'),
  getReports: (params = {}) => {
    const query = new URLSearchParams();
    if (params.report_type) query.append('report_type', params.report_type);
    if (params.status) query.append('status', params.status);
    const qs = query.toString() ? `?${query.toString()}` : '';
    return request(`/api/reports${qs}`);
  },
  getReportById: (id) => request(`/api/reports/${id}`),
  createLostReport: (data) => request('/api/reports/lost', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  createFoundReport: (data) => request('/api/reports/found', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  findMatches: (lostReportId) => request(`/api/matches/${lostReportId}`, {
    method: 'POST',
  }),
};
