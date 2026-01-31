import express from "express";
import WebSocket, { WebSocketServer } from "ws";
import si from "systeminformation";
import { exec } from "child_process";
import cors from "cors";
import Rcon from "rcon-client";

const app = express();
app.use(cors());

const server = app.listen(3001, () =>
  console.log("✅ Backend running on http://localhost:3001")
);

const wss = new WebSocketServer({ server });
console.log("✅ WebSocket server started");

// ===============================
// 🔹 НАЛАШТУВАННЯ (ЗМІНИ ПІД СЕБЕ)
// ===============================

// ШЛЯХ ДО ЛОГІВ MINECRAFT (ВАЖЛИВО!)
const logPath = "C:/minecraft/server/logs/latest.log";

// RCON (ВАЖЛИВО!)
const rconConfig = {
  host: "127.0.0.1",
  port: 25575,
  password: "12345"   // ← заміни на свій пароль із server.properties
};

// ===============================
// 🔹 БУФЕР ЛОГІВ
// ===============================
let logBuffer = [];

// ===============================
// 🔹 ЧИТАННЯ ЛОГІВ MINECRAFT (REALTIME)
// ===============================
const logWatcher = exec(
  `powershell -Command "Get-Content '${logPath}' -Wait"`
);

logWatcher.stdout.on("data", (data) => {
  const lines = data.toString().split("\n").filter(Boolean);

  lines.forEach(line => {
    logBuffer.push(line);
    if (logBuffer.length > 300) logBuffer.shift(); // обмеження пам'яті

    // Розсилаємо всім підключеним клієнтам
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: "log",
          message: line,
          time: new Date().toLocaleTimeString()
        }));
      }
    });
  });
});

// ===============================
// 🔹 ОТРИМАННЯ ОНЛАЙН-ГРАВЦІВ (RCON)
// ===============================
async function getOnlinePlayers() {
  try {
    const rcon = await Rcon.connect(rconConfig);
    const response = await rcon.send("list");
    await rcon.end();

    // Формат відповіді Minecraft:
    // "There are 2 of a max of 20 players online: Steve, Alex"

    const playersPart = response.split(":")[1] || "";
    const players = playersPart
      .split(",")
      .map(p => p.trim())
      .filter(p => p.length > 0);

    return players;

  } catch (err) {
    console.error("❌ RCON error:", err.message);
    return [];
  }
}

// ===============================
// 🔹 НАДСИЛАЄМО СПИСОК ГРАВЦІВ КОЖНІ 5 СЕК
// ===============================
setInterval(async () => {
  const players = await getOnlinePlayers();

  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        type: "players",
        players
      }));
    }
  });

}, 5000);

// ===============================
// 🔹 НАДСИЛАЄМО CPU/RAM КОЖНІ 2 СЕК
// ===============================
setInterval(async () => {
  const cpu = await si.currentLoad();
  const mem = await si.mem();

  const stats = {
    type: "stats",
    cpu: Math.round(cpu.currentLoad),
    ramUsed: (mem.active / 1024 / 1024 / 1024).toFixed(2),
    ramTotal: (mem.total / 1024 / 1024 / 1024).toFixed(1),
  };

  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(stats));
    }
  });

}, 2000);

// ===============================
// 🔹 ПІДКЛЮЧЕННЯ ФРОНТЕНДУ
// ===============================
wss.on("connection", ws => {
  console.log("🟢 Frontend connected");

  // Надсилаємо останні 50 логів при підключенні
  ws.send(JSON.stringify({
    type: "history",
    logs: logBuffer.slice(-50)
  }));
});
