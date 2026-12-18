import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function ReportLost() {
  const [formData, setFormData] = useState({
    item_name: '',
    color: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage(null);

    const payload = {
      item_name: formData.item_name.trim(),
      color: formData.color.trim() || null,
      location: formData.location.trim(),
      date: formData.date.trim(),
      description: formData.description.trim(),
    };

    if (!payload.item_name || !payload.location || !payload.description || !payload.date) {
      setErrorMessage('Please fill in all required fields (Item Name, Date, Location, Description).');
      return;
    }
    if (payload.item_name.length < 2) {
      setErrorMessage('Item Name must be at least 2 characters long.');
      return;
    }
    if (payload.location.length < 2) {
      setErrorMessage('Location must be at least 2 characters long.');
      return;
    }
    if (payload.description.length < 3) {
      setErrorMessage('Detailed Description must be at least 3 characters long.');
      return;
    }

    try {
      setLoading(true);
      setErrorMessage(null);

      const result = await api.createLostReport(payload);

      setSuccessMessage(
        `Lost item report submitted successfully! Generated Report ID: #${result.id}`
      );

      // Reset form
      setFormData({
        item_name: '',
        color: '',
        location: '',
        date: new Date().toISOString().split('T')[0],
        description: '',
      });
    } catch (err) {
      setErrorMessage(err.message || 'Failed to submit report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container form-page-container">
      <div className="form-card form-card-lost">
        <div className="form-header">
          <span className="form-icon">📤</span>
          <div>
            <h2 className="form-title">Report a Lost Item</h2>
            <p className="form-subtitle">Tell us about the item you lost so we can help locate it.</p>
          </div>
        </div>

        {successMessage && (
          <div className="alert alert-success">
            <span>
              🎉 {successMessage}{' '}
              <Link to="/reports" className="alert-link">
                View Reports &rarr;
              </Link>
            </span>
            <button
              type="button"
              className="alert-dismiss"
              onClick={() => setSuccessMessage(null)}
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        )}

        {errorMessage && (
          <div className="alert alert-error">
            <span>⚠️ {errorMessage}</span>
            <button
              className="alert-dismiss"
              onClick={() => setErrorMessage(null)}
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-group">
            <label htmlFor="item_name" className="form-label">
              Item Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="item_name"
              name="item_name"
              value={formData.item_name}
              onChange={handleChange}
              placeholder="e.g. Black Leather Wallet, iPhone 14, Blue Backpack"
              className="form-input"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="color" className="form-label">
                Color
              </label>
              <input
                type="text"
                id="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Black, Navy Blue, Silver"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="date" className="form-label">
                Date Lost <span className="required">*</span>
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location" className="form-label">
              Where did you lose it? <span className="required">*</span>
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. College Library 2nd floor, Cafeteria, Science Lab"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Detailed Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe identifying marks, brand names, contents inside, stickers, or distinctive features..."
              className="form-textarea"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-lost btn-submit"
          >
            {loading ? (
              <>
                <span className="btn-spinner" aria-hidden="true"></span>
                Submitting Report...
              </>
            ) : (
              'Submit Lost Report'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
