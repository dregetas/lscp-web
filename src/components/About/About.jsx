import "./About.css";

const About = ({ onClose }) => {
  return (
    <div className="about-overlay" onClick={onClose}>
      <div 
        className="about-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="about-header">
          <h2>About LSCP</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="about-body">
          <p>
            <strong>LSCP</strong> — Local Server Control Panel  
            for managing your Minecraft server.
          </p>

          <p>
            Version: 1.0.0  
            <br />
            Author: You 🙂
          </p>
        </div>

        <div className="about-footer">
          <button className="btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
