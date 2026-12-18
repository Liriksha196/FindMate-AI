import React from 'react';
import { Link } from 'react-router-dom';

export default function AIMatches() {
  return (
    <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="card placeholder-card">
        <div className="placeholder-badge">Upcoming Feature</div>
        <h2 className="placeholder-title">✨ AI Matching</h2>
        <p className="placeholder-description">
          Intelligent matching will be available after the agentic AI layer is integrated in the next phase.
        </p>

        <div className="agent-pipeline-preview">
          <h4 className="preview-heading">Planned Multi-Agent Architecture:</h4>
          <div className="pipeline-steps">
            <div className="pipeline-step">
              <span className="step-num">1</span>
              <div>
                <strong>Coordinator Agent</strong>
                <p>Orchestrates the matching workflow for submitted lost items.</p>
              </div>
            </div>
            <div className="pipeline-step">
              <span className="step-num">2</span>
              <div>
                <strong>Search Agent</strong>
                <p>Retrieves candidate found items from SQLite.</p>
              </div>
            </div>
            <div className="pipeline-step">
              <span className="step-num">3</span>
              <div>
                <strong>Matching & Ranking Agent</strong>
                <p>Analyzes item name, color, location, and description to calculate explainable confidence scores.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="placeholder-actions">
          <Link to="/reports" className="btn btn-outline">
            Browse Active Reports
          </Link>
          <Link to="/lost" className="btn btn-lost">
            Submit Lost Report
          </Link>
        </div>
      </div>
    </div>
  );
}
