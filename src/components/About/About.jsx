import { useEffect } from "react";
import "./About.css";

const About = ({ onClose }) => {
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="about-overlay" onClick={onClose}>
      <div 
        className="about-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="about-header">
          <h2>
            <svg className="about-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            About
          </h2>
          <button className="close-btn" onClick={onClose} aria-label="Close about">
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div className="about-body">
          <div className="info-section">
            <div className="section-title">
              <svg className="section-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path>
              </svg>
              Local Server Control Panel
            </div>
            <p>
              A modern, feature-rich <strong>Minecraft server management</strong> interface 
              designed to make server administration simple and intuitive.
            </p>
            <span className="version-badge">Version 0.1.0</span>
          </div>

          <div className="info-section">
            <div className="section-title">
              <svg className="section-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Features
            </div>
            <ul className="feature-list">
              <li>Real-time server monitoring and statistics</li>
              <li>Quick server controls (start, stop, restart)</li>
              <li>Live player list with connection details</li>
              <li>Beautiful dark mode interface</li>
              <li>Responsive design for all devices</li>
              <li>Customizable settings and preferences</li>
            </ul>
          </div>

          <div className="info-section">
            <div className="section-title">
              <svg className="section-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
              Stats
            </div>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-value">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">24/7</span>
                <span className="stat-label">Support</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">&lt;50ms</span>
                <span className="stat-label">Response</span>
              </div>
            </div>
          </div>

          <div className="info-section">
            <div className="section-title">
              <svg className="section-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
              Built With
            </div>
            <p>
              <strong>React</strong> • <strong>Node.js</strong> • <strong>WebSocket</strong> • Modern CSS
            </p>
            <p style={{ marginTop: '12px', fontSize: '13px', color: '#8892b0' }}>
              Made with ❤️ for the Minecraft community
            </p>
          </div>
        </div>

        <div className="about-footer">
          <button className="btn-secondary" onClick={onClose}>
            Documentation
          </button>
          <button className="btn-primary" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;