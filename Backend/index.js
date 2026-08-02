const http = require('http');
const { Server } = require('socket.io');

const createApp = require('./src/app');
const registerRoomSocket = require('./src/sockets/roomSocket');

const app = createApp();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

registerRoomSocket(io);

server.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});