import { motion } from "framer-motion";
import { FaServer, FaCog, FaTerminal } from "react-icons/fa";
import "./Sidebar.css";

const menuItems = [
  { id: "server", label: "Server", icon: <FaServer /> },
  { id: "options", label: "Options", icon: <FaCog /> },
  { id: "console", label: "Console", icon: <FaTerminal /> },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <motion.aside 
      className="sidebar"
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <div className="sidebar-top">
        <h3>Navigation</h3>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <motion.button
            key={item.id}
            className={`sidebar-btn ${activeTab === item.id ? "active" : ""}`}
            onClick={() => setActiveTab(item.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="icon">{item.icon}</span>
            {item.label}
          </motion.button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="profile">
          <img 
            src="https://mc-heads.net/avatar/Steve/64" 
            alt="admin"
          />
          <div>
            <p>Steve</p>
            <span>Admin</span>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
