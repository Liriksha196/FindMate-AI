import React, { useState, useEffect, useCallback, useRef } from 'react';
import ReportCard from '../components/ReportCard';
import { api } from '../services/api';

export default function ViewReports() {
  const [reports, setReports] = useState([]);
  const [filterType, setFilterType] = useState('all'); // 'all', 'lost', 'found'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestIdRef = useRef(0);

  const loadReports = useCallback(async (type) => {
    const currentRequestId = ++requestIdRef.current;
    try {
      setLoading(true);
      setError(null);

      // Perform filtering through API endpoint
      const param = type === 'all' ? null : type;
      const data = await api.getReports(param);
      if (currentRequestId === requestIdRef.current) {
        setReports(data);
      }
    } catch (err) {
      if (currentRequestId === requestIdRef.current) {
        setError(err.message);
      }
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadReports(filterType);
  }, [filterType, loadReports]);

  return (
    <div className="page-container">
      <div className="reports-page-header">
        <div>
          <h2 className="section-title">📋 View Reports</h2>
          <p className="section-subtitle">
            Browse all active lost and found reports stored in SQLite
            {!loading && !error ? ` (${reports.length} shown)` : ''}.
          </p>
        </div>

        {/* Filter & Refresh Controls */}
        <div className="reports-controls">
          <div className="filter-button-group">
            <button
              type="button"
              className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
            >
              All Reports
            </button>
            <button
              type="button"
              className={`filter-btn filter-btn-lost ${filterType === 'lost' ? 'active' : ''}`}
              onClick={() => setFilterType('lost')}
            >
              🔴 Lost Only
            </button>
            <button
              type="button"
              className={`filter-btn filter-btn-found ${filterType === 'found' ? 'active' : ''}`}
              onClick={() => setFilterType('found')}
            >
              🟢 Found Only
            </button>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => loadReports(filterType)}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : '↻ Refresh'}
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>
            <strong>Notice:</strong> {error}
          </span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => loadReports(filterType)}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Fetching reports from database...</p>
        </div>
      ) : error ? null : reports.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <h3>No reports found.</h3>
          <p>
            {filterType === 'all'
              ? 'No lost or found items have been reported yet.'
              : `No ${filterType} item reports currently in the database.`}
          </p>
        </div>
      ) : (
        <div className="reports-grid">
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </div>
  );
}
