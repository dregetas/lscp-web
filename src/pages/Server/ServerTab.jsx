import { motion } from "framer-motion";
import useServerState from "../../hooks/useServerState";
import "./ServerTab.css";

export default function ServerTab() {
  const {
    status,
    players,
    ram,
    uptime,
    startServer,
    stopServer,
    restartServer
  } = useServerState();

  const formatUptime = (m) => {
    const h = Math.floor(m / 60);
    const min = m % 60;
    return `${h}h ${min}m`;
  };

  return (
    <div className="server-page">
      {/* ==== HEADER ==== */}
      <div className="server-header">
        <h2>Server Dashboard</h2>

        <div className={`status status-${status}`}>
          <span className="status-dot" />
          {status}
        </div>
      </div>

      {/* ==== METRICS ==== */}
      <div className="cards">
        <div className="card">
          <h3>Players</h3>
          <p>{players.length} / 20</p>
        </div>

        <div className="card">
          <h3>RAM</h3>
          <p>{ram} GB</p>
        </div>

        <div className="card">
          <h3>Uptime</h3>
          <p>{formatUptime(uptime)}</p>
        </div>
      </div>

      {/* ==== CONTROLS ==== */}
      <div className={`server-controls ${status === "offline" ? "offline" : ""}`}>
        {status === "offline" && (
          <button className="btn start" onClick={startServer}>
            Start Server
          </button>
        )}

        {status === "online" && (
          <>
            <button className="btn stop" onClick={stopServer}>
              Stop Server
            </button>
            <button className="btn restart" onClick={restartServer}>
              Restart
            </button>
          </>
        )}

        {(status === "starting" || status === "stopping") && (
          <button className="btn disabled" disabled>
            Processing...
          </button>
        )}
      </div>

      {/* ==== PLAYERS ==== */}
      <h3 className="players-title">Online Players</h3>

      <motion.div
        className="players-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {players.length === 0 ? (
        <div className="players-empty">
          {status === "offline"
            ? "Server is offline"
            : "No players online"}
        </div>
      ) : (
    players.map((p) => (
      <motion.div
        key={p.uuid}
        className="player-card"
        whileHover={{ scale: 1.03 }}
      >
        <img
          src={`https://mc-heads.net/avatar/${p.uuid}/64`}
          alt={p.name}
        />
        <span>{p.name}</span>
      </motion.div>
    ))
  )}
    </motion.div>
    </div>
  );
}
