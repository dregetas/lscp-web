import "./Settings.css";

const Settings = ({ onClose }) => {
  return (
    <div className="settings-overlay" onClick={onClose}>
      <div 
        className="settings-modal"
        onClick={(e) => e.stopPropagation()} // щоб клік всередині не закривав вікно
      >
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="settings-body">
          <div className="setting-item">
            <label>Dark mode</label>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="setting-item">
            <label>Auto-refresh server data</label>
            <input type="checkbox" />
          </div>

          <div className="setting-item">
            <label>Show player list</label>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="setting-item">
            <label>Enable notifications</label>
            <input type="checkbox" />
          </div>
        </div>

        <div className="settings-footer">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary">
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
