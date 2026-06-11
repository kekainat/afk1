const net = require("net");

const HOST = "your-server-ip";
const PORT = 25565;

setInterval(() => {
  const socket = new net.Socket();

  socket.setTimeout(5000);

  socket.connect(PORT, HOST, () => {
    console.log(`[${new Date().toISOString()}] Server is reachable`);
    socket.destroy();
  });

  socket.on("error", () => {
    console.log(`[${new Date().toISOString()}] Server is offline`);
  });

  socket.on("timeout", () => {
    console.log(`[${new Date().toISOString()}] Timeout`);
    socket.destroy();
  });
}, 60000);
