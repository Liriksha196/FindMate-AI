import React from 'react';

export default function ReportCard({ report }) {
  const isLost = report.report_type === 'lost';

  return (
    <div className={`report-card ${isLost ? 'report-card-lost' : 'report-card-found'}`}>
      <div className="report-card-header">
        <span className={`badge ${isLost ? 'badge-lost' : 'badge-found'}`}>
          {isLost ? '🔴 LOST' : '🟢 FOUND'}
        </span>
        <span className="report-id">ID #{report.id}</span>
      </div>

      <h3 className="report-title">{report.item_name}</h3>

      <div className="report-details-grid">
        <div className="detail-item">
          <span className="detail-label">Location:</span>
          <span className="detail-value">{report.location}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Date:</span>
          <span className="detail-value">{report.date}</span>
        </div>

        {report.color && (
          <div className="detail-item">
            <span className="detail-label">Color:</span>
            <span className="detail-value">{report.color}</span>
          </div>
        )}

        <div className="detail-item">
          <span className="detail-label">Status:</span>
          <span className="detail-value status-tag">{report.status}</span>
        </div>
      </div>

      <div className="report-description">
        <p>{report.description}</p>
      </div>
    </div>
  );
}
