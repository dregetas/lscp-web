import { useState, useEffect } from "react";
import "./Settings.css";

const Settings = ({ onClose }) => {
  // Store initial state
  const [initialSettings, setInitialSettings] = useState({
    darkMode: true,
    autoRefresh: false,
    playerList: true,
    notifications: false
  });

  // Current state
  const [settings, setSettings] = useState({ ...initialSettings });
  const [showSuccess, setShowSuccess] = useState(false);

  // Check if there are unsaved changes
  const hasChanges = JSON.stringify(settings) !== JSON.stringify(initialSettings);

  // Handle setting toggle
  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Handle save
  const handleSave = () => {
    setInitialSettings({ ...settings });
    setShowSuccess(true);
    
    // Hide success message and close modal
    setTimeout(() => {
      setShowSuccess(false);
      setTimeout(() => {
        onClose();
      }, 300);
    }, 1500);
  };

  // Handle cancel
  const handleCancel = () => {
    if (hasChanges) {
      if (window.confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        setSettings({ ...initialSettings });
        onClose();
      }
    } else {
      onClose();
    }
  };

  // Handle reset to defaults
  const handleReset = () => {
    if (window.confirm('Reset all settings to default values?')) {
      setSettings({
        darkMode: true,
        autoRefresh: false,
        playerList: true,
        notifications: false
      });
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCancel();
      } else if (e.key === 'Enter' && hasChanges) {
        handleSave();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [hasChanges, settings, initialSettings]);

  return (
    <>
      <div className="settings-overlay" onClick={handleCancel}>
        <div 
          className="settings-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="settings-header">
            <h2>
              <svg className="settings-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              Settings
            </h2>
            <button className="close-btn" onClick={handleCancel} aria-label="Close settings">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <div className="settings-body">
            <div className="settings-group">
              <div className="group-title">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                </svg>
                Appearance
              </div>
              
              <div className="setting-item" onClick={() => handleToggle('darkMode')}>
                <div className="setting-content">
                  <div className="setting-info">
                    <div className="setting-label">
                      <svg className="setting-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                      </svg>
                      Dark mode
                    </div>
                    <div className="setting-description">Use dark theme for the interface</div>
                  </div>
                  <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={settings.darkMode}
                      onChange={() => handleToggle('darkMode')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>

            <div className="settings-group">
              <div className="group-title">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path>
                </svg>
                Server
              </div>

              <div className="setting-item" onClick={() => handleToggle('autoRefresh')}>
                <div className="setting-content">
                  <div className="setting-info">
                    <div className="setting-label">
                      <svg className="setting-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                      </svg>
                      Auto-refresh server data
                    </div>
                    <div className="setting-description">Automatically update server information</div>
                  </div>
                  <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={settings.autoRefresh}
                      onChange={() => handleToggle('autoRefresh')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="setting-item" onClick={() => handleToggle('playerList')}>
                <div className="setting-content">
                  <div className="setting-info">
                    <div className="setting-label">
                      <svg className="setting-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                      </svg>
                      Show player list
                    </div>
                    <div className="setting-description">Display connected players in sidebar</div>
                  </div>
                  <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={settings.playerList}
                      onChange={() => handleToggle('playerList')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>

            <div className="settings-group">
              <div className="group-title">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                </svg>
                Notifications
              </div>

              <div className="setting-item" onClick={() => handleToggle('notifications')}>
                <div className="setting-content">
                  <div className="setting-info">
                    <div className="setting-label">
                      <svg className="setting-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                      </svg>
                      Enable notifications
                    </div>
                    <div className="setting-description">Receive alerts about server events</div>
                  </div>
                  <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={settings.notifications}
                      onChange={() => handleToggle('notifications')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>

            <div className="keyboard-hint">
              Press <span className="kbd">Enter</span> to save • <span className="kbd">Esc</span> to cancel
            </div>
          </div>

          <div className="settings-footer">
            <button className="reset-btn" onClick={handleReset}>
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Reset to defaults
            </button>
            <div className="action-buttons">
              <button className="btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button 
                className="btn-primary" 
                onClick={handleSave}
                disabled={!hasChanges}
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="success-message">
          <svg className="success-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>Settings saved successfully!</span>
        </div>
      )}
    </>
  );
};

export default Settings;