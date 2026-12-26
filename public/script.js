const API_URL = "/api/energy";
const INTERVAL = 3000;

async function updateDashboard() {
    const connection = document.getElementById("connection");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        document.getElementById("energy").textContent =
            `${data.energy_fe.toLocaleString("pt-BR")} FE`;

        document.getElementById("capacity").textContent =
            `${data.capacity_fe.toLocaleString("pt-BR")} FE`;

        document.getElementById("percentage").textContent =
            `${data.percentage.toFixed(2)}%`;

        document.getElementById("progress-bar").style.width =
            `${Math.min(100, Math.max(0, data.percentage))}%`;

        const status = document.getElementById("status");
        status.textContent = data.status;

        status.style.color = {
            OK: "#4ade80",
            LOW: "#facc15",
            CRITICAL: "#f87171",
            FULL: "#38bdf8"
        }[data.status] || "#e5e7eb";

        document.getElementById("timestamp").textContent =
            new Date(data.timestamp).toLocaleString("pt-BR");

        connection.textContent = "● Conectado";
        connection.style.color = "#4ade80";

    } catch (error) {
        connection.textContent = "● Desconectado";
        connection.style.color = "#f87171";

        console.error("Erro ao consultar API:", error);
    }
}

updateDashboard();
setInterval(updateDashboard, INTERVAL);

