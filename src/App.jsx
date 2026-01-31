import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import Settings from "./components/Settings/Settings";
import About from "./components/About/About";

import ServerTab from "./pages/Server/ServerTab";
import OptionsTab from "./pages/Options/OptionsTab";
import ConsoleTab from "./pages/Console/ConsoleTab";

import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("server");
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="app-layout">
      <Header 
        onOpenSettings={() => setShowSettings(true)}
        onOpenAbout={() => setShowAbout(true)}
      />

      <div className="main">
        <Sidebar setActiveTab={setActiveTab} />

        <div className="content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="page-wrapper"
            >
              {activeTab === "server" && <ServerTab />}
              {activeTab === "options" && <OptionsTab />}
              {activeTab === "console" && <ConsoleTab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {showSettings && <Settings onClose={() => setShowSettings(false)} />}
      {showAbout && <About onClose={() => setShowAbout(false)} />}
    </div>
  );
}

export default App;
