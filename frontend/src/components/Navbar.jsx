import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-badge">🔍</span>
          <span className="brand-title">
            FindMate<span className="brand-accent">AI</span>
          </span>
        </Link>

        <nav className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Home
          </NavLink>
          <NavLink
            to="/lost"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Report Lost
          </NavLink>
          <NavLink
            to="/found"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Report Found
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            View Reports
          </NavLink>
          <NavLink
            to="/matches"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            AI Matches
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
