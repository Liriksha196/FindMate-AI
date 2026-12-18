import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import StatCard from '../components/StatCard';
import ReportCard from '../components/ReportCard';
import { FileQuestion, CheckCircle2, Files, Sparkles, ArrowRight } from 'lucide-react';

export default function Dashboard({ setActiveTab, onSelectLostForMatching }) {
  const [stats, setStats] = useState({ total_lost: 0, total_found: 0, total_reports: 0 });
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [statsData, reportsData] = await Promise.all([
          api.getStats(),
          api.getReports(),
        ]);
        setStats(statsData);
        setRecentReports(reportsData.slice(0, 4));
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <div className="card" style={{
        padding: '2.5rem',
        marginBottom: '2rem',
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)',
        color: 'white',
        borderRadius: '16px',
        boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.4)',
      }}>
        <div style={{ maxWidth: '650px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.12)', padding: '0.35rem 0.85rem', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1rem' }}>
            <Sparkles size={14} /> Multi-Agent AI Matching Engine
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '0.85rem' }}>
            Reuniting People with What Matters Most.
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#cbd5e1', marginBottom: '1.75rem', lineHeight: 1.6 }}>
            FindMate AI uses autonomous search, attribute scoring, and ranking agents to accurately match lost belongings with reported found items.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('report-lost')}
              className="btn-lost"
              style={{ padding: '0.75rem 1.25rem' }}
            >
              Report Lost Item
            </button>
            <button
              onClick={() => setActiveTab('report-found')}
              className="btn-found"
              style={{ padding: '0.75rem 1.25rem' }}
            >
              Report Found Item
            </button>
            <button
              onClick={() => setActiveTab('ai-matches')}
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                padding: '0.75rem 1.25rem',
                borderRadius: '8px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              Run AI Matches <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Live Statistics */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
          Platform Overview
        </h2>
        <div className="grid-3">
          <StatCard
            title="Lost Item Reports"
            value={stats.total_lost}
            icon={FileQuestion}
            color="#e11d48"
            trend="Active inquiries awaiting resolution"
          />
          <StatCard
            title="Found Item Reports"
            value={stats.total_found}
            icon={CheckCircle2}
            color="#059669"
            trend="Candidate items ready for matching"
          />
          <StatCard
            title="Total Reports Registered"
            value={stats.total_reports}
            icon={Files}
            color="#4f46e5"
            trend="Stored in persistent SQLite database"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Recent Activity
          </h2>
          <button
            onClick={() => setActiveTab('view-reports')}
            style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            View All Reports <ArrowRight size={14} />
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Loading recent reports...</div>
        ) : recentReports.length === 0 ? (
          <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            No reports registered yet. Be the first to submit a lost or found report!
          </div>
        ) : (
          <div className="grid-2">
            {recentReports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                onFindMatches={onSelectLostForMatching}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
