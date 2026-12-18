import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import ViewReports from './pages/ViewReports';
import AIMatches from './pages/AIMatches';

export default function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lost" element={<ReportLost />} />
          <Route path="/found" element={<ReportFound />} />
          <Route path="/reports" element={<ViewReports />} />
          <Route path="/matches" element={<AIMatches />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>
            <strong>FindMate AI</strong> &mdash; Intelligent Lost &amp; Found Platform
          </p>
          <p className="footer-subtext">
            Powered by React, Vite, FastAPI, and SQLite.
          </p>
        </div>
      </footer>
    </div>
  );
}
