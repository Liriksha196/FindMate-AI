import React from 'react';
import { CheckCircle, AlertCircle, MapPin, Calendar, Tag, ShieldCheck } from 'lucide-react';

export default function MatchCard({ match }) {
  const { candidate_report, match_score, confidence_level, reasons, breakdown } = match;

  const getScoreBadgeColor = (score) => {
    if (score >= 75) return { bg: '#ecfdf5', text: '#059669', border: '#a7f3d0' };
    if (score >= 50) return { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' };
    return { bg: '#fffbeb', text: '#d97706', border: '#fde68a' };
  };

  const badgeStyle = getScoreBadgeColor(match_score);

  return (
    <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          <span className="badge-found" style={{ marginBottom: '0.4rem' }}>
            Found Candidate #{candidate_report.id}
          </span>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {candidate_report.item_name}
          </h3>
        </div>

        <div style={{
          padding: '0.5rem 1rem',
          borderRadius: '9999px',
          background: badgeStyle.bg,
          color: badgeStyle.text,
          border: `1px solid ${badgeStyle.border}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>{match_score}%</span>
          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 700 }}>
            {confidence_level} Match
          </span>
        </div>
      </div>

      {/* Item Metadata */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)' }}>
          <MapPin size={15} color="#6366f1" />
          <span><strong>Location:</strong> {candidate_report.location}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)' }}>
          <Tag size={15} color="#6366f1" />
          <span><strong>Color:</strong> {candidate_report.color || 'Unspecified'}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)' }}>
          <Calendar size={15} color="#6366f1" />
          <span><strong>Found On:</strong> {candidate_report.date}</span>
        </div>
      </div>

      {/* Description */}
      <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '1.25rem', color: 'var(--text-secondary)' }}>
        <strong>Found Description:</strong> {candidate_report.description}
      </div>

      {/* Factor Breakdown Meters */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Attribute Confidence Breakdown
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
          {Object.entries(breakdown).map(([dim, val]) => (
            <div key={dim} style={{ background: '#f1f5f9', padding: '0.5rem', borderRadius: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', textTransform: 'capitalize', fontWeight: 600 }}>
                <span>{dim}</span>
                <span>{Math.round(val * 100)}%</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: '#e2e8f0', borderRadius: '2px', marginTop: '4px', overflow: 'hidden' }}>
                <div style={{
                  width: `${Math.round(val * 100)}%`,
                  height: '100%',
                  background: val >= 0.7 ? '#10b981' : val >= 0.4 ? '#6366f1' : '#f59e0b',
                }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Explainable Reasons */}
      <div>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <ShieldCheck size={14} color="#059669" />
          Why This Candidate Matches:
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
          {reasons.map((reason, idx) => (
            <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <CheckCircle size={14} color="#059669" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
