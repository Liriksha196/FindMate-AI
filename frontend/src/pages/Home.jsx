import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { api } from '../services/api';

export default function Home() {
  const [stats, setStats] = useState({
    lostCount: 0,
    foundCount: 0,
    totalCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch reports to calculate live counts from SQLite backend
      const allReports = await api.getReports();
      const lost = allReports.filter((r) => r.report_type === 'lost').length;
      const found = allReports.filter((r) => r.report_type === 'found').length;

      setStats({
        lostCount: lost,
        foundCount: found,
        totalCount: allReports.length,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">AI-Powered Platform</div>
        <h1 className="hero-title">FindMate AI</h1>
        <h2 className="hero-subtitle">Your Intelligent Lost & Found Companion</h2>
        <p className="hero-description">
          FindMate AI helps people reconnect with their lost belongings using intelligent
          AI-powered matching. Submit a lost or found report to get started.
        </p>

        <div className="hero-actions">
          <Link to="/lost" className="btn btn-lost">
            📤 Report Lost Item
          </Link>
          <Link to="/found" className="btn btn-found">
            📥 Report Found Item
          </Link>
          <Link to="/reports" className="btn btn-outline">
            📋 View All Reports
          </Link>
        </div>
      </section>

      {/* Connection Error Banner */}
      {error && (
        <div className="alert alert-error">
          <span>
            <strong>Connection Notice:</strong> {error}
          </span>
          <button type="button" className="btn btn-outline btn-sm" onClick={loadStats}>
            Retry
          </button>
        </div>
      )}

      {/* Statistics Section */}
      <section className="stats-section">
        <h3 className="section-title">📊 Platform Statistics</h3>
        {loading ? (
          <div className="loading-indicator">
            <div className="spinner spinner-sm"></div>
            <span>Loading statistics from server...</span>
          </div>
        ) : (
          <div className="stats-grid">
            <StatCard
              title="Total Lost Reports"
              value={error ? '—' : stats.lostCount}
              icon="🔴"
              variant="lost"
              description="Active inquiries filed by users"
            />
            <StatCard
              title="Total Found Reports"
              value={error ? '—' : stats.foundCount}
              icon="🟢"
              variant="found"
              description="Items safely turned in"
            />
            <StatCard
              title="Total Reports"
              value={error ? '—' : stats.totalCount}
              icon="📋"
              variant="default"
              description="Live records stored in SQLite"
            />
          </div>
        )}
      </section>

      {/* How it Works Section */}
      <section className="info-cards-grid">
        <div className="info-card">
          <div className="info-card-icon">1️⃣</div>
          <h4>Submit a Report</h4>
          <p>Detail what you lost or found including item description, color, date, and location.</p>
        </div>
        <div className="info-card">
          <div className="info-card-icon">2️⃣</div>
          <h4>Central Database</h4>
          <p>Reports are securely validated through FastAPI and saved into SQLite.</p>
        </div>
        <div className="info-card">
          <div className="info-card-icon">3️⃣</div>
          <h4>AI Reconnection</h4>
          <p>Soon, our multi-agent pipeline will analyze attributes and notify potential matches.</p>
        </div>
      </section>
    </div>
  );
}
